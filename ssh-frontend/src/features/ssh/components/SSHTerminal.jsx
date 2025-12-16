import { useEffect, useRef } from "react";
import { Terminal } from "xterm";
import "xterm/css/xterm.css";
import "../styles/warp-terminal.css";
import { createSSHSocket } from "../services/sshSocket";

export default function SSHTerminal({ sessionId }) {
  const termRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (!sessionId || initialized.current) return;

    initialized.current = true;

    const term = new Terminal({
      cursorBlink: true,
      fontFamily: "JetBrains Mono, monospace",
      fontSize: 14,
      theme: {
        background: "#0a0d14",
        foreground: "#e6edf3",
        cursor: "#7aa2f7",
      },
      padding: 16,
    });

    term.open(termRef.current);
    term.focus();

    createSSHSocket(sessionId, term);
  }, [sessionId]);

  return (
    <div className="warp-shell">
      <div className="warp-header">SSH Session</div>
      <div className="warp-terminal" ref={termRef} />
    </div>
  );
}
