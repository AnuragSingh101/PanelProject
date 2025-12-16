const express = require("express");
const SSHCredential = require("../models/SSHCredential");

const router = express.Router();

// Save SSH credentials
router.post("/save", async (req, res) => {
  try {
    const { host, username, password, port } = req.body;

    const record = await SSHCredential.create({
      host,
      username,
      password,
      port,
    });

    res.json({
      success: true,
      sessionId: record._id,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
