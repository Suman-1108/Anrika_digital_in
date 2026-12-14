const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: [true, "Project title is required"], trim: true },
    category: {
      type: String,
      enum: ["web", "ads", "photo-video", "branding", "all"],
      required: true,
    },
    categoryLabel: { type: String, trim: true, default: "" },
    client: { type: String, required: [true, "Client name is required"], trim: true },
    year: { type: String, trim: true, default: "2026" },
    description: { type: String, required: [true, "Project description is required"], trim: true },
    image: { type: String, required: [true, "Project image URL is required"], trim: true },
    aspectRatio: { type: String, enum: ["portrait", "landscape", "square"], default: "landscape" },
    deliverables: [{ type: String, trim: true }],
    metrics: { type: String, trim: true, default: "" },
    accentColor: { type: String, trim: true, default: "#722F37" },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    industry: { type: mongoose.Schema.Types.ObjectId, ref: "Industry", default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true, collection: "projects" }
);

projectSchema.index({ title: "text", client: "text", description: "text" });
projectSchema.index({ category: 1, status: 1 });

module.exports = mongoose.models.Project || mongoose.model("Project", projectSchema);
