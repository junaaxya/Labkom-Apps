"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { TbAlertTriangle, TbCheck, TbTool, TbUser } from "react-icons/tb";

type Status = "available" | "inUse" | "broken" | "maintenance";

const statuses: Record<Status, { label: string; note: string; icon: IconType; seat: string }> = {
  available: {
    label: "Tersedia",
    note: "Siap dipakai. Pindai QR di PC kalau nanti ada yang bermasalah.",
    icon: TbCheck,
    seat: "bg-status-available text-dark",
  },
  inUse: {
    label: "Digunakan",
    note: "Sedang dipakai. Aslab bisa memantau kondisinya dari jauh.",
    icon: TbUser,
    seat: "bg-cream text-dark",
  },
  broken: {
    label: "Rusak",
    note: "Kerusakan sudah dilaporkan. Tiketnya masuk ke daftar kerja aslab.",
    icon: TbAlertTriangle,
    seat: "bg-status-broken text-dark",
  },
  maintenance: {
    label: "Perawatan",
    note: "Sedang diperbaiki, jadi pilih PC lain dulu.",
    icon: TbTool,
    seat: "bg-status-maintenance text-dark",
  },
};

const layout: Status[] = [
  "inUse", "available", "available", "inUse", "available",
  "available", "inUse", "broken", "available", "inUse",
  "inUse", "available", "inUse", "available", "maintenance",
  "available", "available", "inUse", "available", "available",
];

const seats = layout.map((status, index) => ({
  code: `PC-${String(index + 1).padStart(2, "0")}`,
  status,
}));

export function LabMapDemo() {
  const [selected, setSelected] = useState(7);
  const seat = seats[selected];
  const current = statuses[seat.status];
  const CurrentIcon = current.icon;

  return (
    <figure className="overflow-hidden rounded-lg border-[3px] border-dark bg-steel-blue text-white shadow-[8px_8px_0_#1a1a1a]">
      <figcaption className="flex items-baseline justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5">
        <span className="font-heading text-xl font-semibold">Peta lab</span>
        <span className="text-sm">Contoh, bukan data langsung</span>
      </figcaption>

      <div className="px-4 pb-5 pt-4 sm:px-6">
        <div aria-hidden="true" className="mx-auto mb-4 w-1/2 border-b-4 border-white pb-1 text-center text-sm">
          Papan tulis
        </div>
        <div role="group" aria-label="Pilih PC pada contoh peta lab" className="grid grid-cols-5 gap-2 sm:gap-3">
          {seats.map((item, index) => {
            const status = statuses[item.status];
            const Icon = status.icon;
            const active = index === selected;
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={active}
                aria-label={`${item.code}, ${status.label}`}
                onClick={() => setSelected(index)}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-md border-2 border-dark transition-transform duration-150 motion-reduce:transition-none sm:min-h-16 ${status.seat} ${
                  active ? "-translate-y-1 outline-3 outline-offset-2 outline-white" : "hover:-translate-y-0.5"
                }`}
              >
                <Icon aria-hidden="true" className="size-5" />
                <span className="text-xs font-semibold tabular-nums">{item.code.slice(3)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="flex min-h-28 items-start gap-4 border-t-[3px] border-dark bg-white p-4 text-dark sm:px-6">
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-md border-2 border-dark ${current.seat}`}>
          <CurrentIcon aria-hidden="true" className="size-6" />
        </span>
        <p>
          <strong className="font-heading text-lg font-semibold tabular-nums">
            {seat.code}: {current.label}
          </strong>
          <span className="mt-0.5 block text-[0.9375rem] text-muted-foreground">{current.note}</span>
        </p>
      </div>
    </figure>
  );
}
