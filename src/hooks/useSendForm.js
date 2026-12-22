import { useState } from "react";

/** Posts a form to /api/send. status: idle, sending, sent or error. */
export default function useSendForm(type) {
  const [status, setStatus] = useState("idle");

  const send = async (fields) => {
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, ...fields }),
      });
      const body = await res.json();
      setStatus(res.ok && body.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return { status, send, reset: () => setStatus("idle") };
}
