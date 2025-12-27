const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  socket.on("my_message", (data) => {
    console.log("Received my_message:", data);

    socket.emit("my_message_ack", {
      status: "received",
      payload: data,
    });
  });


  socket.onAny((event) => {
    if (event !== "my_message") {
      console.log(`Ignored event: ${event}`);
    }
  });

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Socket.IO server running on port 3000");
});
