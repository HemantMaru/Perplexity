import dotenv from "dotenv";
dotenv.config();

import { initiateSocket } from "./src/sockets/server.socket.js";
import http from "http";

import app from "./src/app.js";
import handleDatabase from "./src/config/database.js";
const httpServer = http.createServer(app);
initiateSocket(httpServer);

handleDatabase();

httpServer.listen(3000, () => {
  console.log("server is running on port 3000");
});
