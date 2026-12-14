const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    number: { type: String, required: true, trim: true },
    title: { type: String, required: [true, "Service title is required"], trim: true },
    subtitle: { type: String, trim: true, default: "" },
    description: { type: String, required: [true, "Service description is required"], trim: true },
    items: [{ type: String, trim: true }],
    features: [{ type: String, trim: true }],
    iconName: { type: String, trim: true, default: "Sparkles" },
    badge: { type: String, trim: true, default: "" },
    image: { type: String, trim: true, default: "" },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    order: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true, collection: "services" }
);

serviceSchema.index({ title: "text", subtitle: "text", description: "text" });
serviceSchema.index({ status: 1, order: 1 });

module.exports = mongoose.models.Service || mongoose.model("Service", serviceSchema);
