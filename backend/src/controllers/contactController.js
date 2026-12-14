const Contact = require("../models/Contact");
const { processContactNotifications } = require("../services/notificationService");
const { AppError, catchAsync, sendSuccess, buildPaginationQuery } = require("../utils/apiResponse");

const submitContact = catchAsync(async (req, res) => {
  const { name, email, phone, company, service, description } = req.body;
  const inquiryCode = `ADI-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .substring(2, 7)
    .toUpperCase()}`;

  const created = await Contact.create({
    inquiryCode,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone ? phone.trim() : "",
    company: company ? company.trim() : "",
    service: service.trim(),
    description: description.trim(),
  });

  try {
    await processContactNotifications(created, { syncSheet: true });
  } catch (err) {
    console.warn("[Contact] Post-save notification notice:", err.message);
  }

  sendSuccess(res, {
    statusCode: 201,
    message:
      "Your inquiry has been received cleanly. Please check your inbox for a confirmation.",
    data: created,
    extra: { inquiryCode },
  });
});

const getContacts = catchAsync(async (req, res) => {
  const { page, limit, skip } = buildPaginationQuery(req.query, 30, 100);
  const filter = {};

  if (req.query.status && req.query.status !== "all") {
    filter.status = req.query.status;
  }

  if (req.query.search && String(req.query.search).trim()) {
    const q = String(req.query.search).trim();
    filter.$or = [
      { name: { $regex: q, $options: "i" } },
      { email: { $regex: q, $options: "i" } },
      { company: { $regex: q, $options: "i" } },
      { service: { $regex: q, $options: "i" } },
      { inquiryCode: { $regex: q, $options: "i" } },
    ];
  }

  const [items, total] = await Promise.all([
    Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Contact.countDocuments(filter),
  ]);

  sendSuccess(res, {
    message: "Contact inquiries retrieved.",
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
  });
});

const getContactById = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const item = await Contact.findOne(
    isObjectId ? { $or: [{ _id: id }, { inquiryCode: id }] } : { inquiryCode: id }
  ).lean();

  if (!item) {
    return next(new AppError("Contact inquiry not found.", 404));
  }

  sendSuccess(res, { message: "Contact inquiry found.", data: item });
});

const updateContact = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const updates = {};
  if (req.body.status !== undefined) updates.status = req.body.status;
  if (req.body.adminNotes !== undefined) updates.adminNotes = req.body.adminNotes;

  const updated = await Contact.findOneAndUpdate(
    isObjectId ? { $or: [{ _id: id }, { inquiryCode: id }] } : { inquiryCode: id },
    updates,
    { new: true, runValidators: true }
  ).lean();

  if (!updated) {
    return next(new AppError("Contact inquiry not found.", 404));
  }

  sendSuccess(res, { message: "Contact inquiry updated.", data: updated });
});

const deleteContact = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const deleted = await Contact.findOneAndDelete(
    isObjectId ? { $or: [{ _id: id }, { inquiryCode: id }] } : { inquiryCode: id }
  );

  if (!deleted) {
    return next(new AppError("Contact inquiry not found.", 404));
  }

  sendSuccess(res, { message: "Contact inquiry deleted." });
});

module.exports = {
  submitContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
};
