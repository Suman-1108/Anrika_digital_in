const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    quote: { type: String, required: [true, "Testimonial quote is required"], trim: true },
    author: { type: String, required: [true, "Author is required"], trim: true },
    title: { type: String, trim: true, default: "" },
    brand: { type: String, trim: true, default: "" },
    year: { type: String, trim: true, default: "2026" },
    category: { type: String, trim: true, default: "" },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "testimonials" }
);

testimonialSchema.index({ quote: "text", author: "text", brand: "text" });

module.exports =
  mongoose.models.Testimonial || mongoose.model("Testimonial", testimonialSchema);
