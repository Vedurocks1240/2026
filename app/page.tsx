"use client";
import { useEffect, useState } from "react";

const TARGET = new Date(2027, 0, 1).getTime(); // midnight in the visitor's time zone

const MEMES = [
  { icon: "🐒", name: "Punch the Monkey", text: "Me holding my plushie while 2026 logs off." },
  { icon: "🧙‍♀️", name: "Malfoid", text: "Wait till my firewall hears about this." },
  { icon: "🦝", name: "Jimothy the Raccoon", text: "New year, same round shape." },
  { icon: "🐈", name: "Scientists Reveal the Hi", text: "Scientists reveal the 2027. It says hi." },
  { icon: "🐧", name: "Nihilist Penguin", text: "Walking away from my 2026 resolutions." },
  { icon: "🤨", name: "Why Would I Deceive You?", text: "\u201CI will sleep early in 2027.\u201D" },
];

export default function Home() {
  const [now, setNow] = useState<number | null>(null);
  const [pick, setPick] = useState(0);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  const left = now === null ? null : Math.max(0, TARGET - now);
  const s = Math.floor((left ?? 0) / 1000);
  const units: [string, number][] = [
    ["days", Math.floor(s / 86400)],
    ["hours", Math.floor(s / 3600) % 24],
    ["minutes", Math.floor(s / 60) % 60],
    ["seconds", s % 60],
  ];
  const done = left === 0;
  const meme = MEMES[pick];

  return (
    <main>
      <div className="grid" aria-hidden />
      <h1 className="glitch" data-text={done ? "HAPPY 2027" : "LOADING 2027"}>
        {done ? "HAPPY 2027" : "LOADING 2027"}
      </h1>
      <p>{done ? "Upload complete. Go hug your people. 🎆" : "Reality update installs at midnight."}</p>

      {!done && (
        <div className="timer" role="timer">
          {units.map(([label, v]) => (
            <div key={label}>
              <b>{left === null ? "--" : String(v).padStart(2, "0")}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}

      <h2>Memes of 2026</h2>
      <section className="terminal" aria-live="polite">
        <div className="icon">{meme.icon}</div>
        <h3>{meme.name}</h3>
        <p>{meme.text}</p>
        <button onClick={() => setPick((pick + 1) % MEMES.length)}>Next meme</button>
      </section>
    </main>
  );
}
