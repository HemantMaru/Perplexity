import { generalResponse, generateChatTitle } from "../services/ai.service.js";
import chatModel from "../models/chat.models.js";
import messageModel from "../models/message.models.js";

export const sendMessage = async (req, res) => {
  const { message, chatId: chatId } = req.body;
  let title = null;
  let chats = null;

  if (!chatId) {
    title = await generateChatTitle(message);
    chats = await chatModel.create({
      chat: req.user.id,
      title,
    });
  }

  const CurrentChatId = chatId || chats._id;
  const userMessage = await messageModel.create({
    message: CurrentChatId,
    role: "user",
    content: message,
  });
  const messages = await messageModel.find({ message: CurrentChatId });
  const result = await generalResponse(messages);
  const aiMessage = await messageModel.create({
    message: CurrentChatId,
    role: "ai",
    content: result,
  });

  res.status(201).json({
    message: "chat create successfully",
    chatId: CurrentChatId,
    chats,
    title,
    aiMessage,
  });
};

export async function getChats(req, res) {
  const user = req.user;

  const chats = await chatModel.find({ chat: user.id });

  res.status(200).json({
    message: "Chats retrieved successfully",
    chats,
  });
}

export async function getMessages(req, res) {
  const { chatId } = req.params;

  const chat = await chatModel.findOne({
    _id: chatId,
    chat: req.user.id,
  });

  if (!chat) {
    return res.status(404).json({
      message: "Chat not found",
    });
  }

  const messages = await messageModel.find({
    message: chatId,
  });

  res.status(200).json({
    message: "Messages retrieved successfully",
    messages,
  });
}

export async function deleteChat(req, res) {
  const { chatId } = req.params;

  const chat = await chatModel.findOneAndDelete({
    _id: chatId,
    chat: req.user.id,
  });

  await messageModel.deleteMany({
    message: chatId,
  });

  if (!chat) {
    return res.status(404).json({
      message: "Chat not found",
    });
  }

  res.status(200).json({
    message: "Chat deleted successfully",
  });
}
