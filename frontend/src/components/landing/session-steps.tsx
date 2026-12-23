"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useInView } from "framer-motion";
import { TbAlertTriangle, TbCheck, TbKey, TbQrcode } from "react-icons/tb";
import styles from "./landing.module.css";
import { useStill } from "./use-still";

const STEP_MS = 4500;

const pop = (delay: number) => ({
  initial: { y: 40, scale: 0.85 },
  whileInView: { y: 0, scale: 1 },
  viewport: { once: true },
  transition: { type: "spring" as const, stiffness: 260, damping: 18, delay },
});

const steps: { title: string; text: string; color: string; screen: ReactNode }[] = [
  {
    title: "Cek jadwal",
    text: "Lihat lab mana yang dipakai kelasmu dan mana yang kosong.",
    color: "bg-orange",
    screen: (
      <div className="w-full space-y-3">
        <p className="font-heading text-2xl font-semibold">Hari ini</p>
        {[
          ["08.00", "Basis Data", "bg-orange"],
          ["10.00", "Lab kosong", "bg-white"],
          ["13.00", "Jaringan", "bg-status-maintenance"],
        ].map(([time, name, color], index) => (
          <motion.p key={time} {...pop(0.1 + index * 0.12)} className={`flex justify-between rounded-md border-2 border-dark px-3 py-2.5 font-semibold lg:py-3.5 ${color}`}>
            <span className="tabular-nums">{time}</span>
            {name}
          </motion.p>
        ))}
      </div>
    ),
  },
  {
    title: "Ambil kunci",
    text: "Penanggung jawab kelas memindai QR kunci. Peminjamnya langsung tercatat.",
    color: "bg-status-maintenance",
    screen: (
      <div className="flex flex-col items-center gap-4 lg:gap-6">
        <div className="relative flex size-36 [--scan:7rem] lg:size-44 lg:[--scan:9rem] items-center justify-center rounded-md border-[3px] border-dark bg-white">
          <TbQrcode className="size-28 lg:size-36" />
          <span className={`${styles.laser} absolute inset-x-2 top-3 h-1 bg-orange`} />
        </div>
        <motion.p {...pop(0.4)} className="flex items-center gap-2 rounded-md border-2 border-dark bg-status-maintenance px-3 py-2.5 text-sm font-semibold lg:text-base">
          <TbKey className="size-6" /> Kunci lab terbuka
        </motion.p>
      </div>
    ),
  },
  {
    title: "Pakai PC",
    text: "Ada yang rusak? Pindai QR di PC itu dan kirim laporannya.",
    color: "bg-status-broken",
    screen: (
      <div className="w-full space-y-3">
        <motion.div {...pop(0.1)} className="rounded-md border-2 border-dark bg-white p-4">
          <p className="flex items-center gap-2 font-heading text-xl font-semibold">
            <TbAlertTriangle className="size-6" /> PC-11
          </p>
          <p className="mt-2">Monitor tidak menyala</p>
        </motion.div>
        <motion.p {...pop(0.35)} className="rounded-md border-2 border-dark bg-orange py-3.5 text-center font-semibold">
          Kirim laporan
        </motion.p>
        <motion.p {...pop(0.75)} className="rounded-md bg-dark px-4 py-3 text-white">
          Laporan masuk ke aslab
        </motion.p>
      </div>
    ),
  },
  {
    title: "Kembalikan kunci",
    text: "Pengembalian dicatat bersama kondisi lab, jadi kelas berikutnya siap masuk.",
    color: "bg-status-available",
    screen: (
      <div className="flex flex-col items-center gap-6 text-center">
        <motion.span
          initial={{ scale: 0.3, rotate: -90 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 220, damping: 13 }}
          className="flex size-28 items-center justify-center rounded-full lg:size-36 border-[3px] border-dark bg-status-available"
        >
          <TbCheck className="size-20" />
        </motion.span>
        <p className="font-heading text-2xl font-semibold">Kunci kembali</p>
      </div>
    ),
  },
];

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="h-[19.5rem] w-60 rounded-t-[2rem] bg-dark p-2 pb-0 sm:h-[24rem] sm:w-64 lg:h-[29rem] lg:w-72">
      <div className="relative flex h-full items-center justify-center overflow-hidden rounded-t-[1.5rem] bg-secondary px-4 pb-6">{children}</div>
    </div>
  );
}

export function SessionSteps() {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: 0.4 });
  const still = useStill();
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const playing = visible && !picked && !still;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  const tilt = active % 2 ? 1 : -1;

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className="mt-8 grid items-center gap-8 sm:mt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-10 lg:gap-20">
        <div
          aria-hidden="true"
          className={`flex h-[21rem] items-end justify-center overflow-hidden rounded-lg border-[3px] border-dark transition-colors duration-500 sm:h-[26rem] lg:h-[32rem] ${steps[active].color}`}
        >
          <motion.div animate={{ rotate: tilt * 3, y: 24 }} initial={false} transition={{ type: "spring", stiffness: 160, damping: 11 }}>
            <Phone>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active}
                  initial={{ x: "120%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-120%" }}
                  transition={{ type: "spring", stiffness: 210, damping: 26 }}
                  className="flex w-full justify-center"
                >
                  {steps[active].screen}
                </motion.div>
              </AnimatePresence>
            </Phone>
          </motion.div>
        </div>

        <ol className="grid gap-2 sm:gap-3">
          {steps.map((step, index) => {
            const current = index === active;
            return (
              <li key={step.title}>
                <button
                  type="button"
                  aria-pressed={current}
                  onClick={() => {
                    setActive(index);
                    setPicked(true);
                  }}
                  className={`relative flex w-full items-start gap-4 overflow-hidden rounded-lg border-[3px] p-3 text-left transition-colors duration-300 sm:p-4 lg:gap-5 lg:p-5 ${
                    current ? "border-dark bg-secondary" : "border-transparent hover:bg-secondary"
                  }`}
                >
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-md border-2 border-dark font-heading text-xl font-semibold tabular-nums transition-[background-color,transform] duration-300 motion-reduce:transition-none lg:size-12 ${
                      current ? `${step.color} -rotate-6` : "bg-white"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-heading text-xl font-semibold leading-tight lg:text-2xl">{step.title}</span>
                    <span className="mt-1 block text-[0.9375rem] leading-normal text-muted-foreground lg:text-lg">{step.text}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 origin-left bg-orange"
                    style={{ transform: `scaleX(${current && playing ? 1 : 0})`, transition: current && playing ? `transform ${STEP_MS}ms linear` : "none" }}
                  />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </MotionConfig>
  );
}
