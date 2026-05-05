import mongoose from "mongoose";
async function handleDatabase() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("connect to db");
}

export default handleDatabase;
