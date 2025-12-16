const mongoose = require("mongoose");

const SSHCredentialSchema = new mongoose.Schema(
  {
    host: { type: String, required: true },
    username: { type: String, required: true },
    password: { type: String, required: true }, // will encrypt later
    port: { type: Number, default: 22 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SSHCredential", SSHCredentialSchema);
