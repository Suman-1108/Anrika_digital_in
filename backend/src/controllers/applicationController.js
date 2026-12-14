const fs = require("fs");
const path = require("path");
const axios = require("axios");
const Career = require("../models/Career");
const JobApplication = require("../models/JobApplication");
const { cloudinary, isCloudinaryConfigured } = require("../config/cloudinary");
const { uploadMediaAsset, getUploadsBaseDir } = require("../services/uploadService");
const { syncApplicationToSheet } = require("../services/googleSheetsService");
const { processApplicationNotifications } = require("../services/notificationService");
const { AppError, catchAsync, sendSuccess, buildPaginationQuery } = require("../utils/apiResponse");

function serializeApplication(doc) {
  return {
    ...doc,
    id: doc.applicationCode || String(doc._id),
  };
}

function buildApplicationQuery(id) {
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  return isObjectId ? { $or: [{ _id: id }, { applicationCode: id }] } : { applicationCode: id };
}

const submitApplication = catchAsync(async (req, res, next) => {
  const {
    jobId = "general-application",
    jobTitle = "General Application",
    fullName = "",
    email = "",
    phone = "",
    currentLocation = "",
    preferredWorkMode = "Remote",
    experience = "",
    education = "",
    technicalSkills = "",
    linkedinUrl = "",
    portfolio = "",
    coverNote = "",
    privacyConsent = "",
  } = req.body || {};

  if (!String(fullName).trim() || !String(email).trim() || !String(phone).trim()) {
    return next(
      new AppError("Full Name, Email Address, and Mobile Number are required.", 400)
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(String(email).trim())) {
    return next(new AppError("Please provide a valid email address.", 400));
  }

  const phoneDigits = String(phone).replace(/[^0-9]/g, "");
  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    return next(new AppError("Please provide a valid mobile number (8 to 15 digits).", 400));
  }

  const normalizedMode = preferredWorkMode === "Onsite" ? "Onsite" : "Remote";

  const consentAccepted =
    privacyConsent === true || privacyConsent === "true" || privacyConsent === "on";
  if (!consentAccepted) {
    return next(new AppError("Privacy consent is required to submit your application.", 400));
  }

  let resumeUpload = null;
  if (req.file) {
    resumeUpload = await uploadMediaAsset(req.file, "anrika/resumes", true);
  }

  let linkedCareer = null;
  if (jobId && jobId !== "general-application") {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(jobId);
    linkedCareer = await Career.findOne(
      isObjectId
        ? { $or: [{ _id: jobId }, { slug: jobId }, { legacyId: jobId }] }
        : { $or: [{ slug: jobId }, { legacyId: jobId }] }
    ).select("_id title");
  }

  const year = new Date().getFullYear();
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  const applicationCode = `APP-${year}-${suffix}`;

  // Store primary application record in MongoDB first
  const createdDoc = await JobApplication.create({
    applicationCode,
    job: linkedCareer ? linkedCareer._id : null,
    jobId: String(jobId).trim(),
    jobTitle: (linkedCareer?.title || String(jobTitle)).trim(),
    fullName: String(fullName).trim(),
    email: String(email).trim().toLowerCase(),
    phone: String(phone).trim(),
    currentLocation: String(currentLocation || "").trim(),
    preferredWorkMode: normalizedMode,
    experience: String(experience || "").trim() || "Fresher",
    education: String(education || "").trim(),
    technicalSkills: String(technicalSkills || "").trim(),
    linkedinUrl: String(linkedinUrl || "").trim(),
    portfolio: String(portfolio || "").trim(),
    coverNote: String(coverNote || "").trim(),
    privacyConsent: true,
    resumeUrl: resumeUpload?.url || "",
    resumePublicId: resumeUpload?.publicId || "",
    resumeName: req.file?.originalname || "",
    resumeMimeType: req.file?.mimetype || "",
    status: "Applied",
    adminNotes: "",
  });

  // Trigger secondary email + Google Sheets sync safely without failing submission on downstream error
  try {
    await processApplicationNotifications(createdDoc, req.file?.buffer || null);
  } catch (notifyErr) {
    console.warn("[Applications] Post-save notifications notice:", notifyErr.message);
  }

  sendSuccess(res, {
    statusCode: 201,
    message: `Your application dossier for '${createdDoc.jobTitle}' has been successfully received.`,
    data: serializeApplication(createdDoc.toObject()),
    extra: {
      applicationId: createdDoc.applicationCode,
      resumeUrl: createdDoc.resumeUrl,
      timestamp: createdDoc.createdAt,
    },
  });
});

const getApplications = catchAsync(async (req, res) => {
  const { page, limit, skip } = buildPaginationQuery(req.query, 50, 100);
  const filter = {};

  if (req.query.status && req.query.status !== "all" && req.query.status !== "All") {
    filter.status = req.query.status;
  }

  if (req.query.search && String(req.query.search).trim()) {
    const q = String(req.query.search).trim();
    filter.$or = [
      { fullName: { $regex: q, $options: "i" } },
      { email: { $regex: q, $options: "i" } },
      { phone: { $regex: q, $options: "i" } },
      { jobTitle: { $regex: q, $options: "i" } },
      { applicationCode: { $regex: q, $options: "i" } },
      { currentLocation: { $regex: q, $options: "i" } },
    ];
  }

  const [docs, total] = await Promise.all([
    JobApplication.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    JobApplication.countDocuments(filter),
  ]);

  const applications = docs.map(serializeApplication);

  sendSuccess(res, {
    message: "Applications retrieved.",
    data: applications,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    extra: { applications, total },
  });
});

const getApplicationById = catchAsync(async (req, res, next) => {
  const doc = await JobApplication.findOne(buildApplicationQuery(req.params.id)).lean();
  if (!doc) {
    return next(new AppError("Application dossier not found.", 404));
  }

  const application = serializeApplication(doc);
  sendSuccess(res, { message: "Application retrieved.", data: application, extra: { application } });
});

const downloadResume = catchAsync(async (req, res, next) => {
  const doc = await JobApplication.findOne(buildApplicationQuery(req.params.id)).lean();
  if (!doc || !doc.resumeUrl) {
    return next(new AppError("Resume file is not available for this application.", 404));
  }

  const filename = path.basename(doc.resumeName || "candidate-resume.pdf").replace(/["\r\n]/g, "_");

  if (doc.resumeUrl.startsWith("/uploads/")) {
    const uploadsBase = path.resolve(getUploadsBaseDir());
    const relPath = doc.resumeUrl.replace(/^\/uploads\//, "");
    const resolvedPath = path.resolve(uploadsBase, relPath);
    if (!resolvedPath.startsWith(uploadsBase) || !fs.existsSync(resolvedPath)) {
      return next(new AppError("Stored resume file not found.", 404));
    }
    return res.download(resolvedPath, filename);
  }

  if (isCloudinaryConfigured() && doc.resumePublicId) {
    const signedUrl = cloudinary.utils.private_download_url(
      doc.resumePublicId,
      path.extname(filename).replace(".", "") || "pdf",
      { resource_type: "raw", type: "authenticated", attachment: true }
    );
    const streamRes = await axios.get(signedUrl, { responseType: "stream", timeout: 15000 });
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    return streamRes.data.pipe(res);
  }

  if (/^https?:\/\//i.test(doc.resumeUrl)) {
    const streamRes = await axios.get(doc.resumeUrl, { responseType: "stream", timeout: 15000 });
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    return streamRes.data.pipe(res);
  }

  return next(new AppError("Unsupported resume storage location.", 400));
});

const updateApplication = catchAsync(async (req, res, next) => {
  const updates = {};
  if (req.body.status !== undefined) updates.status = req.body.status;
  if (req.body.adminNotes !== undefined) updates.adminNotes = req.body.adminNotes;
  if (req.body.interviewSchedule !== undefined) updates.interviewSchedule = req.body.interviewSchedule;

  const updated = await JobApplication.findOneAndUpdate(
    buildApplicationQuery(req.params.id),
    updates,
    {
      new: true,
      runValidators: true,
    }
  ).lean();

  if (!updated) {
    return next(new AppError("Application dossier not found.", 404));
  }

  const application = serializeApplication(updated);
  sendSuccess(res, {
    message: "Application updated successfully.",
    data: application,
    extra: { application },
  });
});

const deleteApplication = catchAsync(async (req, res, next) => {
  const deleted = await JobApplication.findOneAndDelete(buildApplicationQuery(req.params.id));
  if (!deleted) {
    return next(new AppError("Application dossier not found.", 404));
  }

  sendSuccess(res, { message: "Candidate dossier removed." });
});

const retrySheetSync = catchAsync(async (req, res, next) => {
  const appDoc = await JobApplication.findOne(buildApplicationQuery(req.params.id));
  if (!appDoc) {
    return next(new AppError("Application dossier not found.", 404));
  }

  const result = await syncApplicationToSheet(appDoc);
  appDoc.googleSheetsSync = {
    synced: Boolean(result.success),
    lastAttemptAt: new Date(),
    error: result.success ? "" : result.message || "",
  };
  await appDoc.save();

  sendSuccess(res, {
    message: result.message || "Google Sheets retry attempted.",
    data: serializeApplication(appDoc.toObject()),
  });
});

module.exports = {
  submitApplication,
  getApplications,
  getApplicationById,
  downloadResume,
  updateApplication,
  deleteApplication,
  retrySheetSync,
};
