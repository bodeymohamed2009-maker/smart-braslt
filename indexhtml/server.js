require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const authRoutes = require("./routes/auth");
const vitalsRoutes = require("./routes/vitals");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/vitals", vitalsRoutes);

// Realtime IoT Vitals WebSocket
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("join_room", (childId) => {
    socket.join(childId);
    console.log(`Socket ${socket.id} joined room ${childId}`);
  });

  socket.on("device_vital_update", (data) => {
    // Expected { childId, temperature, heartRate, oxygenLevel }
    // Emit to subscribed parents/doctors
    io.to(data.childId).emit("live_vitals", data);
    
    // TODO: In a production app, save these directly to Redis and run AI anomaly checks here.
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

app.get("/health", (req, res) => res.json({ status: "ok", service: "smartcare-backend" }));

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`🚀 SmartCare API running on http://localhost:${PORT}`);
});
