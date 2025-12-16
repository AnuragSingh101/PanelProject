import { useState } from "react";
import SSHForm from "../components/SSHForm";
import SSHTerminal from "../components/SSHTerminal";

export default function SSHPage() {
  const [sessionId, setSessionId] = useState(null);
  const [ready, setReady] = useState(false);

  async function handleSubmit(data) {
    const res = await fetch("http://localhost:4000/api/ssh/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (result.success && result.sessionId) {
      setSessionId(result.sessionId);
      setReady(true); // 🚨 important
    }
  }

  if (!ready) {
    return <SSHForm onSubmit={handleSubmit} />;
  }

  return <SSHTerminal sessionId={sessionId} />;
}
