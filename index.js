const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");
const cors = require('cors');

const app = express();

// Use correct PORT for Render
const PORT = process.env.PORT || 5000;

// Dynamic frontend URL
const isDev = process.env.NODE_ENV === 'development';
const URL = isDev ? 'http://localhost:3000' : 'https://draw-shala.vercel.app';

// CORS for Express
app.use(cors({ origin: URL }));

const httpServer = createServer(app);

// CORRECT socket.io CORS
const io = new Server(httpServer, {
  cors: {
    origin: URL,
    methods: ["GET", "POST"]
  }
});

// SOCKET EVENTS
io.on("connection", (socket) => {
  console.log("client connected");

  socket.on('beginPath', (arg) => {
    socket.broadcast.emit('beginPath', arg);
  });

  socket.on('drawLine', (arg) => {
    socket.broadcast.emit('drawLine', arg);
  });

  socket.on('changeConfig', (arg) => {
    socket.broadcast.emit('changeConfig', arg);
  });
});

// START SERVER
httpServer.listen(PORT, () => {
  console.log("Server running on:", PORT);
});
