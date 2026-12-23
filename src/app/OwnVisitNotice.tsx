"use client";

import { useEffect, useState } from "react";
import { countChoiceFrom, saveCountChoice } from "@/lib/own-visits";

/** Saves a `?count=on|off` choice and says so. Renders nothing for visitors. */
export function OwnVisitNotice() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const choice = countChoiceFrom(window.location.search);
    if (!choice) return;
    if (!saveCountChoice(choice)) {
      setMessage("This browser blocks site storage, so the choice can't be saved.");
    } else if (choice === "off") {
      setMessage("Visits from this browser are no longer counted.");
    } else {
      setMessage("Visits from this browser are counted again.");
    }
  }, []);

  if (!message) return null;

  return (
    <div
      role="status"
      style={{
        position: "fixed",
        top: 16,
        left: 16,
        right: 16,
        zIndex: 1000,
        margin: "0 auto",
        maxWidth: 440,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "12px 16px",
        borderRadius: 12,
        border: "1px solid rgba(77,240,196,.4)",
        background: "#06181C",
        color: "#E8F6F4",
        fontSize: 14,
      }}
    >
      <span>{message}</span>
      <button type="button" onClick={() => setMessage(null)} style={{ color: "inherit", fontWeight: 600, textDecoration: "underline" }}>
        Close
      </button>
    </div>
  );
}
