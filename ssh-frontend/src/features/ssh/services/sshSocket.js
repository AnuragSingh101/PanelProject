export function createSSHSocket(sessionId, terminal) {
const ws = new WebSocket(import.meta.env.VITE_WS_URL);

  ws.onopen = () => {
    ws.send(
      JSON.stringify({
        type: "connect",
        sessionId,
      })
    );
  };

  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.type === "output") terminal.write(msg.data);
    if (msg.type === "error")
      terminal.writeln(`\r\nERROR: ${msg.message}\r\n`);
  };

  terminal.onData((data) => {
    ws.send(JSON.stringify({ type: "input", data }));
  });
}
