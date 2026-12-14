const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Member name is required"], trim: true },
    role: { type: String, required: [true, "Role is required"], trim: true },
    department: { type: String, trim: true, default: "Creative" },
    bio: { type: String, trim: true, default: "" },
    avatarUrl: { type: String, trim: true, default: "" },
    linkedin: { type: String, trim: true, default: "" },
    office: { type: String, trim: true, default: "Thoothukudi" },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "teammembers" }
);

teamMemberSchema.index({ name: "text", role: "text" });

module.exports =
  mongoose.models.TeamMember || mongoose.model("TeamMember", teamMemberSchema);
