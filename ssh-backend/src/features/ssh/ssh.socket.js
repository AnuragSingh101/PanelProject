const { Client } = require("ssh2");
const SSHCredential = require("../../models/SSHCredential");

function sshSocketHandler(ws) {
  let sshClient = null;
  let shellStream = null;

  ws.on("message", async (message) => {
    try {
      const data = JSON.parse(message.toString());

      // CONNECT USING SAVED SESSION
      if (data.type === "connect") {
        const record = await SSHCredential.findById(data.sessionId);

        if (!record) {
          ws.send(
            JSON.stringify({
              type: "error",
              message: "SSH session not found",
            })
          );
          return;
        }

        sshClient = new Client();

        sshClient
          .on("ready", () => {
            ws.send(
              JSON.stringify({
                type: "status",
                message: "SSH Connected",
              })
            );

            sshClient.shell((err, stream) => {
              if (err) {
                ws.send(
                  JSON.stringify({
                    type: "error",
                    message: err.message,
                  })
                );
                return;
              }

              shellStream = stream;

              stream.on("data", (chunk) => {
                ws.send(
                  JSON.stringify({
                    type: "output",
                    data: chunk.toString(),
                  })
                );
              });

              stream.on("close", () => {
                sshClient.end();
              });
            });
          })
          .on("error", (err) => {
            ws.send(
              JSON.stringify({
                type: "error",
                message: err.message,
              })
            );
          })
          .connect({
            host: record.host,
            port: record.port || 22,
            username: record.username,
            password: record.password,
          });
      }

      // TERMINAL INPUT
      if (data.type === "input" && shellStream) {
        shellStream.write(data.data);
      }
    } catch (err) {
      ws.send(
        JSON.stringify({
          type: "error",
          message: err.message,
        })
      );
    }
  });

  ws.on("close", () => {
    if (sshClient) sshClient.end();
  });
}

module.exports = { sshSocketHandler };
