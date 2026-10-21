"use client";

import { useEffect, useRef, useState } from "react";
import "./CountdownTimer.css";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function FlipCard({ value, small }: { value: string; small?: boolean }) {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(value);
  const [flipKey, setFlipKey] = useState(0);

  // Track value changes during render so the flip starts on the same frame
  if (value !== current) {
    setPrevious(current);
    setCurrent(value);
    setFlipKey((k) => k + 1);
  }

  const flipping = flipKey > 0;

  return (
    <div className={`flip-card${small ? " flip-card--small" : ""}`}>
      {/* Static halves: top shows the new value, bottom the old one until the flap lands */}
      <div className="flip-half flip-top">
        <span className="flip-value">{current}</span>
      </div>
      <div className="flip-half flip-bottom">
        <span className="flip-value">{flipping ? previous : current}</span>
      </div>

      {flipping && (
        <div key={flipKey}>
          <div className="flip-half flip-top flip-flap-top">
            <span className="flip-value">{previous}</span>
          </div>
          <div className="flip-half flip-bottom flip-flap-bottom">
            <span className="flip-value">{current}</span>
          </div>
        </div>
      )}

      <div className="flip-split" />
      <div className="flip-hinge flip-hinge--left" />
      <div className="flip-hinge flip-hinge--right" />
    </div>
  );
}

export default function CountdownTimer({ targetDate }: { targetDate: string }) {
  const target = new Date(targetDate).getTime();
  const [time, setTime] = useState<TimeLeft | null>(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => setTime(getTimeLeft(target));
    const first = requestAnimationFrame(tick);
    const id = setInterval(tick, 1000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
    };
  }, [target]);

  // Fade the cards in when the section scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const units = [
    { label: "Days", value: time ? pad(time.days) : "00" },
    { label: "Hours", value: time ? pad(time.hours) : "00" },
    { label: "Minutes", value: time ? pad(time.minutes) : "00" },
    { label: "Seconds", value: time ? pad(time.seconds) : "00" },
  ];

  return (
    <div ref={ref} className={`countdown${visible ? " countdown--visible" : ""}`} role="timer" aria-live="off">
      {units.map((unit, i) => (
        <div key={unit.label} className="countdown-unit" style={{ animationDelay: `${i * 120}ms` }}>
          <FlipCard value={unit.value} small={unit.value.length > 2} />
          <p className="countdown-label">{unit.label}</p>
        </div>
      ))}
    </div>
  );
}
