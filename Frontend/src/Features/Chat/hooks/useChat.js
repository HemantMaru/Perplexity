import { initializeSocketConnection } from "../services/chat.socket";

import {
  addMessage,
  setCurrentChatId,
  setChatTitle,
  setgetMessages,
} from "../chat.slices";
import { useDispatch } from "react-redux";
import {
  sendMessage,
  getChats,
  getMessages,
  deleteChats,
} from "../services/chat.api";

export const useChat = () => {
  const dispatch = useDispatch();
  // const handleSendMessages = async (message, chatId) => {
  //   const response = await sendMessage(message, chatId);
  //   const { chats, aiMessage } = response;
  //   const newChatId = chats.chat || chats._id;
  //   dispatch(setCurrentChatId(newChatId));
  //   dispatch(
  //     addMessage({
  //       content: message,
  //       role: "user",
  //       chatId: newChatId,
  //     }),
  //   );

  //   // ai
  //   dispatch(
  //     addMessage({
  //       content: aiMessage.content,
  //       role: "ai",
  //       chatId: newChatId,
  //     }),
  //   );
  // };

  //

  const handleSendMessages = async (message, chatId) => {
    try {
      const response = await sendMessage(message, chatId);

      const { chatId: newChatId, aiMessage } = response;

      // ✅ pehle id set kar
      dispatch(setCurrentChatId(newChatId));

      // ✅ user message correct id ke saath
      dispatch(
        addMessage({
          content: message,
          role: "user",
          chatId: newChatId,
        }),
      );

      // ✅ ai message
      dispatch(
        addMessage({
          content: aiMessage.content,
          role: "ai",
          chatId: newChatId,
        }),
      );
    } catch (error) {
      console.log(error);
    }
  };
  const handleGetChats = async () => {
    const response = await getChats();
    const { chats } = response;
    dispatch(setChatTitle(chats));
  };

  const handleGetMessage = async (chatId) => {
    const response = await getMessages(chatId);

    const { messages } = response;
    // dispatch(setCurrentChatId(chatId));
    dispatch(setgetMessages(messages));
  };

  const handleDeleteChats = async (chatId) => {
    const response = await deleteChats(chatId);
    // const { messages } = response;
    // dispatch(setCurrentChatId(chatId));
    // dispatch(setgetMessages(messages));
  };

  return {
    initializeSocketConnection,
    handleSendMessages,
    handleGetChats,
    handleGetMessage,
    handleDeleteChats,
  };
};
