const mongoose = require("mongoose");

const APPLICATION_STATUSES = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Interview Completed",
  "Selected",
  "Rejected",
  "Hired",
  // Legacy compatibility statuses
  "new",
  "reviewing",
  "shortlisted",
  "rejected",
  "hired",
];

const jobApplicationSchema = new mongoose.Schema(
  {
    applicationCode: { type: String, unique: true, required: true, trim: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Career", default: null },
    jobId: { type: String, required: true, trim: true },
    jobTitle: { type: String, required: true, trim: true },
    fullName: { type: String, required: [true, "Full name is required"], trim: true },
    email: { type: String, required: [true, "Email is required"], lowercase: true, trim: true },
    phone: { type: String, required: [true, "Mobile number is required"], trim: true },
    currentLocation: { type: String, trim: true, default: "" },
    preferredWorkMode: {
      type: String,
      enum: ["Remote", "Onsite"],
      default: "Remote",
    },
    experience: { type: String, trim: true, default: "Fresher" },
    education: { type: String, trim: true, default: "" },
    technicalSkills: { type: String, trim: true, default: "" },
    linkedinUrl: { type: String, trim: true, default: "" },
    portfolio: { type: String, trim: true, default: "" },
    coverNote: { type: String, trim: true, default: "" },
    privacyConsent: { type: Boolean, default: true },
    resumeUrl: { type: String, trim: true, default: "" },
    resumePublicId: { type: String, trim: true, default: "" },
    resumeName: { type: String, trim: true, default: "" },
    resumeMimeType: { type: String, trim: true, default: "" },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: "Applied",
    },
    interviewSchedule: {
      date: { type: String, trim: true, default: "" },
      time: { type: String, trim: true, default: "" },
      mode: { type: String, trim: true, default: "" },
      meetingLinkOrLocation: { type: String, trim: true, default: "" },
      notes: { type: String, trim: true, default: "" },
    },
    adminNotes: { type: String, trim: true, default: "" },
    googleSheetsSync: {
      synced: { type: Boolean, default: false },
      lastAttemptAt: { type: Date, default: null },
      error: { type: String, default: "" },
    },
    emailNotificationSent: { type: Boolean, default: false },
  },
  { timestamps: true, collection: "jobapplications" }
);

jobApplicationSchema.index({ fullName: "text", email: "text", jobTitle: "text", currentLocation: "text" });
jobApplicationSchema.index({ status: 1, createdAt: -1 });
jobApplicationSchema.index({ email: 1, jobId: 1 });

module.exports =
  mongoose.models.JobApplication || mongoose.model("JobApplication", jobApplicationSchema);
