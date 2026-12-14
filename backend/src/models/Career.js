const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema(
  {
    legacyId: { type: String, unique: true, sparse: true, trim: true },
    slug: { type: String, unique: true, sparse: true, trim: true, lowercase: true },
    title: { type: String, required: [true, "Job title is required"], trim: true },
    department: {
      type: String,
      trim: true,
      required: [true, "Department is required"],
    },
    location: { type: String, default: "Remote / Onsite", trim: true },
    workModes: {
      type: [String],
      enum: ["Remote", "Onsite"],
      default: ["Remote", "Onsite"],
    },
    type: { type: String, required: true, trim: true, default: "Full-time" },
    experience: { type: String, trim: true, default: "Freshers may apply" },
    salary: { type: String, trim: true, default: "" },
    openingsCount: { type: Number, default: null },
    applicationDeadline: { type: Date, default: null },
    summary: { type: String, required: [true, "Job summary is required"], trim: true },
    responsibilities: [{ type: String, trim: true }],
    requirements: [{ type: String, trim: true }],
    preferredSkills: [{ type: String, trim: true }],
    status: { type: String, enum: ["active", "draft", "closed"], default: "active" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true, collection: "careers" }
);

careerSchema.index({ title: "text", summary: "text", department: "text", preferredSkills: "text" });
careerSchema.index({ status: 1, department: 1 });
careerSchema.index({ workModes: 1, status: 1 });

module.exports = mongoose.models.Career || mongoose.model("Career", careerSchema);
