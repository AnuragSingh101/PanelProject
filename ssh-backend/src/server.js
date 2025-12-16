const http = require("http");
const WebSocket = require("ws");
const app = require("./app");
const { sshSocketHandler } = require("./features/ssh/ssh.socket");

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on("connection", sshSocketHandler);

const PORT = 4000;
server.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
