import mongoose, { mongo } from "mongoose";
const chatSchema = new mongoose.Schema(
  {
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    title: {
      type: String,
      trim: true,
      default: "New chat",
    },
  },
  {
    timestamps: true,
  },
);
const chatModel = mongoose.model("chat", chatSchema);

export default chatModel;
