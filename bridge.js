import express from "express";
import fetch from "node-fetch";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// Ganti dengan URL HTTPS server kamu
const TARGET_BASE = "https://gps.fanatech.net/api";

// Forward registrasi perangkat
app.post("/api/device/register", async (req, res) => {
  try {
    const response = await fetch(`${TARGET_BASE}/device/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.text();
    res.status(response.status).send(data);
  } catch (err) {
    console.error("Error forwarding:", err);
    res.status(500).json({ error: "Bridge error" });
  }
});

// Forward data GPS
app.post("/api/gps/store", async (req, res) => {
  try {
    const response = await fetch(`${TARGET_BASE}/gps/store`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.text();
    res.status(response.status).send(data);
  } catch (err) {
    console.error("Error forwarding:", err);
    res.status(500).json({ error: "Bridge error" });
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`🌐 Bridge aktif di port ${PORT}`);
});
