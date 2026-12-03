"use client";
import { useEffect, useState } from "react";

const STEPS = [
  { word: "Explore", note: "the data", img: "/intro/explore.jpg", color: "#b9a6ff" },
  { word: "Build", note: "the product", img: "/intro/build.jpg", color: "#6ee7b7" },
  { word: "Design", note: "the experience", img: "/intro/design.jpg", color: "#ff8ac7" },
];
const STEP_MS = 1200;

export default function IntroSplash() {
  const [phase, setPhase] = useState<"playing" | "leaving" | "done">("playing");
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem("introSeen");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setPhase("done");
      return;
    }
    document.body.style.overflow = "hidden";
    const timers: number[] = [];
    STEPS.forEach((_, i) => {
      if (i > 0) timers.push(window.setTimeout(() => setStep(i), i * STEP_MS));
    });
    timers.push(window.setTimeout(() => setPhase("leaving"), STEPS.length * STEP_MS));
    timers.push(window.setTimeout(() => setPhase("done"), STEPS.length * STEP_MS + 700));
    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase === "done") {
      sessionStorage.setItem("introSeen", "1");
      document.body.style.overflow = "";
    }
  }, [phase]);

  if (phase === "done") return null;
  const current = STEPS[step];

  return (
    <div className={"intro" + (phase === "leaving" ? " leaving" : "")} role="presentation">
      {STEPS.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.img}
          src={s.img}
          alt=""
          className={"intro-img" + (i === step ? " on" : "")}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      ))}
      <div className="intro-text">
        <p className="intro-note">ivy atieng</p>
        <p className="intro-word" style={{ color: current.color }} key={step}>
          {current.word}<span> {current.note}</span>
        </p>
        <div className="intro-dots" aria-hidden="true">
          {STEPS.map((_, i) => (
            <i key={i} className={i <= step ? "on" : ""} />
          ))}
        </div>
      </div>
      <button className="intro-skip" onClick={() => setPhase("leaving")}>
        Skip intro
      </button>
    </div>
  );
}
