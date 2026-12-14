const Career = require("../models/Career");
const { slugify } = require("./crudFactory");
const { AppError, catchAsync, sendSuccess, buildPaginationQuery } = require("../utils/apiResponse");

function serializeCareer(doc) {
  const workModes =
    Array.isArray(doc.workModes) && doc.workModes.length > 0
      ? doc.workModes
      : ["Remote", "Onsite"];

  return {
    ...doc,
    id: doc.legacyId || doc.slug || String(doc._id),
    slug: doc.slug || doc.legacyId || String(doc._id),
    workModes,
    preferredSkills: Array.isArray(doc.preferredSkills) ? doc.preferredSkills : [],
  };
}

function normalizeStringList(value, splitCommas = false) {
  if (Array.isArray(value)) {
    return value
      .filter((item) => typeof item === "string" && item.trim().length > 0)
      .map((s) => s.trim());
  }
  if (typeof value === "string") {
    const splitter = splitCommas ? /[\n,]/ : /\n/;
    return value
      .split(splitter)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function buildCareerQuery(idOrSlug) {
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(idOrSlug);
  return isObjectId
    ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug }, { legacyId: idOrSlug }] }
    : { $or: [{ slug: idOrSlug }, { legacyId: idOrSlug }] };
}

const getJobs = catchAsync(async (req, res) => {
  const { page, limit, skip } = buildPaginationQuery(req.query, 50, 100);
  const filter = {};

  const includeAll = req.query.all === "true" && Boolean(req.user);
  if (!includeAll) {
    filter.status = req.query.status && req.user ? req.query.status : "active";
  } else if (req.query.status && req.query.status !== "All") {
    filter.status = req.query.status;
  }

  if (req.query.department && req.query.department !== "All" && req.query.department !== "All Positions") {
    filter.department = req.query.department;
  }

  if (req.query.workMode && ["Remote", "Onsite"].includes(req.query.workMode)) {
    filter.workModes = req.query.workMode;
  }

  if (req.query.search && String(req.query.search).trim()) {
    const q = String(req.query.search).trim();
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { summary: { $regex: q, $options: "i" } },
      { department: { $regex: q, $options: "i" } },
      { preferredSkills: { $regex: q, $options: "i" } },
    ];
  }

  const [docs, total] = await Promise.all([
    Career.find(filter).sort({ createdAt: 1 }).skip(skip).limit(limit).lean(),
    Career.countDocuments(filter),
  ]);

  const jobs = docs.map(serializeCareer);

  sendSuccess(res, {
    message: "Job openings retrieved.",
    data: jobs,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    extra: { jobs, total },
  });
});

const getJobById = catchAsync(async (req, res, next) => {
  const doc = await Career.findOne(buildCareerQuery(req.params.id)).lean();
  if (!doc || (!req.user && doc.status !== "active")) {
    return next(new AppError("Job opening not found.", 404));
  }

  const job = serializeCareer(doc);
  sendSuccess(res, { message: "Job opening retrieved.", data: job, extra: { job } });
});

const createJob = catchAsync(async (req, res) => {
  const body = req.body;
  const baseSlug = slugify(body.slug || body.title);
  const existing = await Career.findOne({ $or: [{ slug: baseSlug }, { legacyId: baseSlug }] }).lean();
  const finalSlug = existing
    ? `${baseSlug}-${Math.random().toString(36).substring(2, 6)}`
    : baseSlug;

  const workModes =
    Array.isArray(body.workModes) && body.workModes.length > 0
      ? body.workModes
      : ["Remote", "Onsite"];

  const created = await Career.create({
    legacyId: finalSlug,
    slug: finalSlug,
    title: body.title.trim(),
    department: body.department.trim(),
    location: (body.location || workModes.join(" / ")).trim(),
    workModes,
    type: body.type.trim(),
    experience: body.experience ? body.experience.trim() : "Freshers may apply",
    salary: body.salary ? body.salary.trim() : "",
    openingsCount:
      body.openingsCount !== undefined && body.openingsCount !== null && body.openingsCount !== ""
        ? Number(body.openingsCount)
        : null,
    applicationDeadline: body.applicationDeadline ? new Date(body.applicationDeadline) : null,
    summary: body.summary.trim(),
    responsibilities: normalizeStringList(body.responsibilities),
    requirements: normalizeStringList(body.requirements),
    preferredSkills: normalizeStringList(body.preferredSkills, true),
    status: body.status || "active",
    createdBy: req.user ? req.user._id : null,
  });

  const job = serializeCareer(created.toObject());
  sendSuccess(res, {
    statusCode: 201,
    message: `Role '${job.title}' created successfully.`,
    data: job,
    extra: { job },
  });
});

const updateJob = catchAsync(async (req, res, next) => {
  const updates = { ...req.body };

  if (updates.responsibilities !== undefined) {
    updates.responsibilities = normalizeStringList(updates.responsibilities);
  }
  if (updates.requirements !== undefined) {
    updates.requirements = normalizeStringList(updates.requirements);
  }
  if (updates.preferredSkills !== undefined) {
    updates.preferredSkills = normalizeStringList(updates.preferredSkills, true);
  }
  if (updates.workModes !== undefined && Array.isArray(updates.workModes) && updates.workModes.length > 0) {
    updates.location = updates.location || updates.workModes.join(" / ");
  }
  if (updates.openingsCount !== undefined) {
    updates.openingsCount =
      updates.openingsCount === null || updates.openingsCount === ""
        ? null
        : Number(updates.openingsCount);
  }
  if (updates.applicationDeadline !== undefined) {
    updates.applicationDeadline = updates.applicationDeadline
      ? new Date(updates.applicationDeadline)
      : null;
  }

  const updated = await Career.findOneAndUpdate(buildCareerQuery(req.params.id), updates, {
    new: true,
    runValidators: true,
  }).lean();

  if (!updated) {
    return next(new AppError("Job opening not found.", 404));
  }

  const job = serializeCareer(updated);
  sendSuccess(res, {
    message: "Job opening updated successfully.",
    data: job,
    extra: { job },
  });
});

const deleteJob = catchAsync(async (req, res, next) => {
  const deleted = await Career.findOneAndDelete(buildCareerQuery(req.params.id));
  if (!deleted) {
    return next(new AppError("Job opening not found.", 404));
  }

  sendSuccess(res, { message: "Job opening deleted successfully." });
});

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
};
