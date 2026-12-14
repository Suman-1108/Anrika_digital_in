const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    inquiryCode: { type: String, unique: true, required: true, trim: true },
    name: { type: String, required: [true, "Name is required"], trim: true },
    email: { type: String, required: [true, "Email is required"], lowercase: true, trim: true },
    phone: { type: String, trim: true, default: "" },
    company: { type: String, trim: true, default: "" },
    service: { type: String, required: [true, "Service is required"], trim: true },
    description: { type: String, required: [true, "Description is required"], trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "archived"],
      default: "new",
    },
    adminNotes: { type: String, trim: true, default: "" },
    emailNotificationSent: { type: Boolean, default: false },
    googleSheetsSync: {
      synced: { type: Boolean, default: false },
      lastAttemptAt: { type: Date, default: null },
      error: { type: String, default: "" },
    },
  },
  { timestamps: true, collection: "contacts" }
);

contactSchema.index({ name: "text", email: "text", company: "text", service: "text" });
contactSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.models.Contact || mongoose.model("Contact", contactSchema);
