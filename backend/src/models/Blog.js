const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: [true, "Blog title is required"], trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: { type: String, trim: true, default: "Insights" },
    tags: [{ type: String, trim: true }],
    featuredImage: { type: String, trim: true, default: "" },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "TeamMember", default: null },
    authorName: { type: String, trim: true, default: "Anrika Editorial" },
    readTime: { type: String, trim: true, default: "4 min read" },
    status: { type: String, enum: ["published", "draft"], default: "draft" },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true, collection: "blogs" }
);

blogSchema.index({ title: "text", excerpt: "text", content: "text" });
blogSchema.index({ status: 1, publishedAt: -1 });

module.exports = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
