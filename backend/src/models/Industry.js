const mongoose = require("mongoose");

const industrySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: [true, "Industry name is required"], trim: true },
    description: { type: String, trim: true, default: "" },
    icon: { type: String, trim: true, default: "Briefcase" },
    image: { type: String, trim: true, default: "" },
    highlights: [{ type: String, trim: true }],
    status: { type: String, enum: ["published", "draft"], default: "published" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "industries" }
);

industrySchema.index({ name: "text", description: "text" });

module.exports = mongoose.models.Industry || mongoose.model("Industry", industrySchema);
