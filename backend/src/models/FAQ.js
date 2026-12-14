const mongoose = require("mongoose");

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: [true, "Question is required"], trim: true },
    answer: { type: String, required: [true, "Answer is required"], trim: true },
    category: { type: String, trim: true, default: "General" },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "faqs" }
);

faqSchema.index({ question: "text", answer: "text" });

module.exports = mongoose.models.FAQ || mongoose.model("FAQ", faqSchema);
