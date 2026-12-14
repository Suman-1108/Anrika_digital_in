const Career = require("../models/Career");
const JobApplication = require("../models/JobApplication");
const Contact = require("../models/Contact");
const Service = require("../models/Service");
const Project = require("../models/Project");
const Blog = require("../models/Blog");
const Subscriber = require("../models/Subscriber");
const Setting = require("../models/Setting");
const { generateChatbotResponse } = require("../services/geminiService");
const { processSubscriberNotifications } = require("../services/notificationService");
const { uploadMediaAsset } = require("../services/uploadService");
const { AppError, catchAsync, sendSuccess, buildPaginationQuery } = require("../utils/apiResponse");

const getDashboardStats = catchAsync(async (req, res) => {
  const [
    totalServices,
    totalProjects,
    activeJobs,
    totalApplications,
    newApplications,
    totalContacts,
    newContacts,
    publishedBlogs,
    totalSubscribers,
    recentContacts,
    recentApplications,
  ] = await Promise.all([
    Service.countDocuments(),
    Project.countDocuments(),
    Career.countDocuments({ status: "active" }),
    JobApplication.countDocuments(),
    JobApplication.countDocuments({ status: { $in: ["Applied", "new"] } }),
    Contact.countDocuments(),
    Contact.countDocuments({ status: "new" }),
    Blog.countDocuments({ status: "published" }),
    Subscriber.countDocuments({ status: "subscribed" }),
    Contact.find().sort({ createdAt: -1 }).limit(5).lean(),
    JobApplication.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  sendSuccess(res, {
    message: "Dashboard metrics retrieved.",
    data: {
      counts: {
        totalServices,
        totalProjects,
        activeJobs,
        totalApplications,
        newApplications,
        totalContacts,
        newContacts,
        publishedBlogs,
        totalSubscribers,
      },
      recentContacts,
      recentApplications,
    },
  });
});

const getSettings = catchAsync(async (req, res) => {
  const items = await Setting.find().sort({ key: 1 }).lean();
  sendSuccess(res, { message: "Settings retrieved.", data: items });
});

const getSettingByKey = catchAsync(async (req, res, next) => {
  const item = await Setting.findOne({ key: req.params.key }).lean();
  if (!item) {
    return next(new AppError("Setting not found.", 404));
  }
  sendSuccess(res, { message: "Setting found.", data: item });
});

const upsertSetting = catchAsync(async (req, res) => {
  const key = req.params.key || req.body.key;
  if (!key) {
    throw new AppError("Setting key is required.", 400);
  }
  const updated = await Setting.findOneAndUpdate(
    { key },
    {
      key,
      value: req.body.value,
      description: req.body.description || "",
      updatedBy: req.user ? req.user._id : null,
    },
    { upsert: true, new: true, runValidators: true }
  ).lean();

  sendSuccess(res, { message: "Setting saved.", data: updated });
});

const deleteSetting = catchAsync(async (req, res, next) => {
  const deleted = await Setting.findOneAndDelete({ key: req.params.key });
  if (!deleted) {
    return next(new AppError("Setting not found.", 404));
  }
  sendSuccess(res, { message: "Setting removed." });
});

const subscribeNewsletter = catchAsync(async (req, res) => {
  const email = req.body.email.trim().toLowerCase();
  let subscriber = await Subscriber.findOne({ email });

  if (subscriber && subscriber.status === "subscribed") {
    return sendSuccess(res, {
      message: "You are already subscribed to our dispatch.",
      data: subscriber,
    });
  }

  if (subscriber) {
    subscriber.status = "subscribed";
    if (req.body.name) subscriber.name = req.body.name.trim();
    await subscriber.save();
  } else {
    subscriber = await Subscriber.create({
      email,
      name: (req.body.name || "").trim(),
      source: req.body.source || "website",
    });
  }

  try {
    await processSubscriberNotifications(subscriber);
  } catch (err) {
    console.warn("[Newsletter] Confirmation notice:", err.message);
  }

  sendSuccess(res, {
    statusCode: 201,
    message: "Thank you for subscribing to ANRIKA DIGITAL INNOVATION.",
    data: subscriber,
  });
});

const getSubscribers = catchAsync(async (req, res) => {
  const { page, limit, skip } = buildPaginationQuery(req.query, 50, 100);
  const [items, total] = await Promise.all([
    Subscriber.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Subscriber.countDocuments(),
  ]);
  sendSuccess(res, {
    message: "Subscribers retrieved.",
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
  });
});

const deleteSubscriber = catchAsync(async (req, res, next) => {
  const deleted = await Subscriber.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return next(new AppError("Subscriber not found.", 404));
  }
  sendSuccess(res, { message: "Subscriber deleted." });
});

const postChatbotMessage = catchAsync(async (req, res) => {
  const result = await generateChatbotResponse(req.body.message, req.body.history);
  return res.status(200).json(result);
});

const uploadMediaHandler = catchAsync(async (req, res, next) => {
  if (!req.file) {
    return next(new AppError("Please select an image file to upload.", 400));
  }
  const folder = typeof req.body?.folder === "string" && req.body.folder.trim()
    ? `anrika/${req.body.folder.trim().replace(/[^a-zA-Z0-9_-]/g, "")}`
    : "anrika/media";
  const uploaded = await uploadMediaAsset(req.file, folder, false);
  sendSuccess(res, {
    statusCode: 201,
    message: "Media asset uploaded successfully.",
    data: uploaded,
  });
});

module.exports = {
  getDashboardStats,
  getSettings,
  getSettingByKey,
  upsertSetting,
  deleteSetting,
  subscribeNewsletter,
  getSubscribers,
  deleteSubscriber,
  postChatbotMessage,
  uploadMediaHandler,
};
