const http = require("http");
const WebSocket = require("ws");
const app = require("./app");
const { sshSocketHandler } = require("./features/ssh/ssh.socket");
require("dotenv").config();

const PORT = process.env.PORT || 4000;

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on("connection", sshSocketHandler);


server.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
