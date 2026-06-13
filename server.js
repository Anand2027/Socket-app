const path = require("path");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer);

const PORT = 3000;

// Browser ko "public" folder ki files deta hai.
app.use(express.static(path.join(__dirname, "public")));

// Har browser/tab ka Socket.IO connection yahan aata hai.
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Client se bheja hua message receive karo.
  socket.on("send-message", (messageData) => {
    console.log("Message received:", messageData);

    // Message sabhi connected users ko bhejo.
    io.emit("receive-message", messageData);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Chat app is running at http://localhost:${PORT}`);
});
