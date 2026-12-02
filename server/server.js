// server.js
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const cors = require("cors");

const dns = require("dns");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const busRoutes = require("./routes/busRoutes");
const stopRoutes = require("./routes/stopRoutes");
const routeRoutes = require("./routes/routeRoutes");
const supportRoutes = require("./routes/supportRoutes");

// Connect to MongoDB with automatic retry for transient startup/DNS issues
const mongoUri = process.env.MONGODB_URI;
const connectMongo = () => {
    if (!mongoUri) {
        console.warn("MONGODB_URI environment variable is missing. Continuing without MongoDB connection.");
        return;
    }

    // Work around Windows Node.js c-ares defaulting to loopback DNS (127.0.0.1), which breaks mongodb+srv SRV lookups
    const dnsServers = dns.getServers();
    if (mongoUri.startsWith("mongodb+srv://") && dnsServers.length === 1 && (dnsServers[0] === "127.0.0.1" || dnsServers[0] === "::1")) {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }

    mongoose.connect(mongoUri)
        .then(() => console.log("Connected to MongoDB successfully"))
        .catch(err => {
            console.error("Failed to connect to MongoDB:", err.message);
            if (mongoUri.startsWith("mongodb+srv://") && err.message.includes("querySrv")) {
                dns.setServers(["8.8.8.8", "1.1.1.1"]);
            }
            console.warn("Retrying MongoDB connection in 5s...");
            setTimeout(connectMongo, 5000);
        });
};
connectMongo();

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/bus", busRoutes);
app.use("/api/stops", stopRoutes);
app.use("/api/routes", routeRoutes);
app.use("/api/support", supportRoutes);

// Serve the client folder as static files (so you can open everything from one server)
app.use(express.static(path.join(__dirname, "..", "client")));

app.get("/health", (req, res) => res.json({ ok: true }));

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`MOCK_OTP=${process.env.MOCK_OTP === "true" ? "ON (use 1234 as OTP)" : "OFF (real SMS)"}`);
});