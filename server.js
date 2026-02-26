require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 4000;
const WA_NUMBER = process.env.WA_NUMBER || "6283895929669";


app.use(express.static(path.join(__dirname)));


app.get("/config", (req, res) => {
  res.json({
    waNumber: WA_NUMBER,
    siteName: process.env.SITE_NAME || "Shop"
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 ${process.env.SITE_NAME} running on port ${PORT}`);
});