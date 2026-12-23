"use client";

import { useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  TbAlertTriangle,
  TbBook2,
  TbCalendarClock,
  TbCalendarEvent,
  TbChartBar,
  TbChecklist,
  TbClockCog,
  TbDeviceDesktop,
  TbKey,
  TbMessages,
  TbRobot,
  TbTicket,
} from "react-icons/tb";

type Feature = { icon: IconType; title: string; text: string };

const roles: { id: string; label: string; features: Feature[] }[] = [
  {
    id: "mahasiswa",
    label: "Mahasiswa",
    features: [
      { icon: TbCalendarEvent, title: "Jadwal lab", text: "Lihat praktikum dan lab yang dipakai sebelum berangkat." },
      { icon: TbAlertTriangle, title: "Lapor kerusakan", text: "Pindai QR di PC, tulis masalahnya, lalu pantau laporannya." },
      { icon: TbCalendarClock, title: "Peminjaman lab", text: "Ajukan tanggal dan jam, lalu tunggu persetujuan di aplikasi." },
      { icon: TbMessages, title: "Chat dukungan", text: "Tanya langsung ke aslab saat butuh bantuan." },
    ],
  },
  {
    id: "aslab",
    label: "Asisten lab",
    features: [
      { icon: TbTicket, title: "Tiket kerusakan", text: "Semua laporan dari mahasiswa terkumpul di satu daftar." },
      { icon: TbBook2, title: "Logbook lab", text: "Catat pemakaian dan kondisi lab tanpa buku tulis." },
      { icon: TbKey, title: "Kunci lab", text: "Lihat kunci mana yang sedang keluar dan siapa pemegangnya." },
      { icon: TbDeviceDesktop, title: "Pemantauan PC", text: "Cek PC yang online dan kondisinya tanpa keliling ruangan." },
    ],
  },
  {
    id: "magang",
    label: "Magang",
    features: [
      { icon: TbChecklist, title: "Absensi", text: "Catat jam masuk dan pulang dari HP." },
      { icon: TbCalendarEvent, title: "Jadwal lab", text: "Lihat kegiatan yang berlangsung di setiap lab." },
      { icon: TbKey, title: "Status kunci", text: "Ketahui kunci lab yang tersedia sebelum datang." },
      { icon: TbRobot, title: "Asisten AI", text: "Tanyakan prosedur atau cara menangani masalah dasar." },
    ],
  },
  {
    id: "koordinator",
    label: "Koordinator",
    features: [
      { icon: TbChecklist, title: "Persetujuan", text: "Tinjau peminjaman lab dan permintaan akses baru." },
      { icon: TbClockCog, title: "Shift aslab", text: "Atur piket dan pantau kehadiran asisten." },
      { icon: TbDeviceDesktop, title: "Pemantauan PC", text: "Lihat kondisi seluruh PC dan kirim perintah dari jauh." },
      { icon: TbChartBar, title: "Laporan", text: "Buka rekap kegiatan lab tanpa menyusunnya dari nol." },
    ],
  },
];

export function RoleTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = roles.length - 1;
    let next: number;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="grid gap-5 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
      <div role="tablist" aria-label="Pilih peran" onKeyDown={onKeyDown} className="grid grid-cols-2 content-start gap-2 lg:grid-cols-1">
        {roles.map((role, index) => (
          <button
            key={role.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            id={`tab-${role.id}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`panel-${role.id}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={`relative min-h-12 rounded-lg border-2 px-4 text-left lg:min-h-14 lg:text-lg font-semibold transition-colors ${
              index === active ? "border-dark text-dark" : "border-white/50 text-white hover:border-white hover:bg-steel-blue-dark"
            }`}
          >
            {index === active && (
              <motion.span
                layoutId="role-active"
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="absolute -inset-0.5 rounded-lg border-2 border-dark bg-orange shadow-[4px_4px_0_#1a1a1a]"
              />
            )}
            <span className="relative">{role.label}</span>
          </button>
        ))}
      </div>

      {roles.map((role, index) => (
        <div
          key={role.id}
          id={`panel-${role.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${role.id}`}
          tabIndex={0}
          hidden={index !== active}
          className="rounded-lg"
        >
          <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
            {role.features.map((feature, featureIndex) => (
              <motion.li
                key={feature.title}
                initial={{ y: 60, rotate: featureIndex % 2 ? 4 : -4 }}
                whileInView={{ y: 0, rotate: 0 }}
                whileHover={{ y: -6, rotate: featureIndex % 2 ? 1 : -1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 240, damping: 17, delay: featureIndex * 0.06 }}
                className="flex gap-4 rounded-lg border-[3px] border-dark bg-white p-4 lg:p-6 text-dark"
              >
                <feature.icon aria-hidden="true" className="size-8 shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold lg:text-xl">{feature.title}</h3>
                  <p className="mt-1 max-w-[38ch] leading-relaxed">{feature.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    </MotionConfig>
  );
}
