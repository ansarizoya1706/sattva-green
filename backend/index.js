import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import mongoose from "mongoose";
import Inquiry from "./models/Inquiry.js";

const app = express();
app.use(express.json());

app.post("/api/inquiries", async (req, res) => {
  try {
    const { name, phone, email, message } = req.body;
    await Inquiry.create({ name, phone, email, message });
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err.message);
    const bad = err.name === "ValidationError";
    res.status(bad ? 400 : 500).json({ ok: false });
  }
});

app.use(express.static("../frontend/dist"));
app.get("*", (req, res) => res.sendFile("index.html", { root: "../frontend/dist" }));

await mongoose.connect(process.env.MONGO_URI);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));