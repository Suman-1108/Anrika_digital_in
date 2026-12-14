const mongoose = require("mongoose");

const subscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: { type: String, trim: true, default: "" },
    source: { type: String, trim: true, default: "website" },
    status: { type: String, enum: ["subscribed", "unsubscribed"], default: "subscribed" },
    confirmationSent: { type: Boolean, default: false },
  },
  { timestamps: true, collection: "subscribers" }
);

subscriberSchema.index({ status: 1 });

module.exports =
  mongoose.models.Subscriber || mongoose.model("Subscriber", subscriberSchema);
