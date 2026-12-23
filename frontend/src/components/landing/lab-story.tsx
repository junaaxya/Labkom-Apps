"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { TbPlayerPause, TbPlayerPlay } from "react-icons/tb";
import { LabMapDemo } from "./lab-map-demo";
import { useStill } from "./use-still";

const LabScene = dynamic(() => import("./lab-scene"), { ssr: false });

const PHASE_MS = 3600;
const phases = [
  { label: "Rusak", text: "Monitor PC-11 mati." },
  { label: "Dilaporkan", text: "Mahasiswa memindai QR, aslab langsung menuju meja." },
  { label: "Diperbaiki", text: "Statusnya terlihat, jadi tidak ada yang salah duduk." },
  { label: "Beres", text: "PC-11 siap dipakai lagi." },
];

/** Shows the flat, clickable lab map when WebGL is unavailable. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <LabMapDemo /> : this.props.children;
  }
}

function Story() {
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root);
  const still = useStill();
  const playing = !paused && !still && visible;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setPhase((value) => (value + 1) % phases.length), PHASE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, playing]);

  return (
    <div ref={root} className="min-w-0">
      <div className="relative aspect-[7/5] w-full">
        <div className="absolute inset-0">
          <LabScene phase={phase} still={still} visible={visible} />
        </div>
        {!still && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Putar animasi" : "Jeda animasi"}
            className="absolute bottom-0 right-0 flex size-11 items-center justify-center rounded-md border-2 border-dark bg-white"
          >
            {paused ? <TbPlayerPlay className="size-5" /> : <TbPlayerPause className="size-5" />}
          </button>
        )}
      </div>
      <div className="mt-3">
        <div role="group" aria-label="Tahap penanganan PC rusak" className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {phases.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={index === phase}
              onClick={() => {
                setPhase(index);
                setPaused(true);
              }}
              className="relative min-h-11 overflow-hidden rounded-md border-2 border-dark bg-white text-xs font-semibold sm:text-sm"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left bg-orange"
                style={{
                  transform: `scaleX(${index === phase ? 1 : 0})`,
                  transition: index === phase && playing ? `transform ${PHASE_MS}ms linear` : "none",
                }}
              />
              <span className="relative">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 min-h-12 text-[0.9375rem] font-medium sm:text-base">{phases[phase].text}</p>
    </div>
  );
}

export function LabStory() {
  return (
    <SceneBoundary>
      <Story />
    </SceneBoundary>
  );
}
