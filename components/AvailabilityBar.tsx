"use client";
import { useEffect, useState } from "react";

export default function AvailabilityBar() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now
    ? now.toLocaleTimeString("en-GB", { timeZone: "Africa/Nairobi", hour12: false })
    : "";
  const date = now
    ? now.toLocaleDateString("en-GB", {
        timeZone: "Africa/Nairobi",
        weekday: "long",
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <div className="avail-bar">
      <span><i className="avail-dot" aria-hidden="true" /> Open to internships and collaborations · Nairobi, KE</span>
      <span suppressHydrationWarning>{time}{date ? ` · ${date}` : ""}</span>
    </div>
  );
}
