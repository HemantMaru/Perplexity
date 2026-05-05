import { createSlice, current } from "@reduxjs/toolkit";
const chatSlices = createSlice({
  name: "chat",
  initialState: {
    geminiChat: [],
    currentChatId: null,
    loading: true,
    error: null,
    chatTitle: [],
    // getMessages: [],
  },
  reducers: {
    addMessage: (state, action) => {
      state.geminiChat.push(action.payload);
    },
    setCurrentChatId: (state, action) => {
      state.currentChatId = action.payload;
    },
    setChatTitle: (state, action) => {
      state.chatTitle = action.payload;
    },
    setgetMessages: (state, action) => {
      state.geminiChat = action.payload;
    },
  },
});

export const { addMessage, setCurrentChatId, setChatTitle, setgetMessages } =
  chatSlices.actions;
export default chatSlices.reducer;
