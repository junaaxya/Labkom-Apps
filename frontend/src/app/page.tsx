import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TbArrowRight, TbBrandAndroid, TbQrcode } from "react-icons/tb";
import { LabStory } from "@/components/landing/lab-story";
import styles from "@/components/landing/landing.module.css";
import { Rise } from "@/components/landing/rise";
import { RoleTabs } from "@/components/landing/role-tabs";
import { SessionSteps } from "@/components/landing/session-steps";
import { SignedInRedirect } from "@/components/landing/signed-in-redirect";
import { SiteHeader } from "@/components/landing/site-header";

const title = "LabKom UNMUH Babel | Jadwal, kunci, dan laporan lab komputer";
const description =
  "Cek jadwal lab, pinjam kunci, dan laporkan PC rusak dari HP. Sistem Laboratorium Komputer Universitas Muhammadiyah Bangka Belitung.";

export const metadata: Metadata = {
  metadataBase: new URL("https://lab-ilkom.my.id"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "LabKom UNMUH Babel",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/icons/labkom-app-icon-512.png", width: 512, height: 512, alt: "Logo LabKom UNMUH Babel" }],
  },
};

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const sectionTitle = "max-w-[18ch] text-balance text-3xl font-semibold leading-[1.1] sm:text-5xl";

const tape = ["Jadwal lab", "Kunci QR", "Lapor PC rusak", "Peminjaman lab", "Logbook", "Pantau PC", "Chat aslab", "Absensi"];

const accessPaths = [
  { href: "/register", title: "Pinjam lab untuk kegiatan", text: "Isi lab, tanggal, jam, dan jumlah peserta." },
  { href: "/register", title: "Daftar magang", text: "Pilih Pengajuan Magang, lalu verifikasi lewat email." },
  { href: "/register", title: "Akses tamu sementara", text: "Untuk workshop, kunjungan, atau kegiatan singkat." },
  { href: "/register/external-student", title: "Mahasiswa prodi lain", text: "Daftar dengan NIM, lalu aktifkan akun lewat email." },
];

const footerLinks = [
  { href: "/login", label: "Masuk" },
  { href: "/register", label: "Ajukan akses" },
  { href: "/download", label: "Aplikasi Android" },
  { href: "/layanan-hosting", label: "Layanan hosting" },
];

export default function Home() {
  return (
    <div className="bg-cream text-dark selection:bg-dark selection:text-white">
      <SignedInRedirect />
      <a href="#konten" className="sr-only z-[60] rounded-lg bg-white px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Langsung ke konten
      </a>
      <SiteHeader />

      <main id="konten" className="pt-[calc(4rem+env(safe-area-inset-top))]">
        <section className={`${container} grid items-center gap-6 py-8 sm:gap-10 sm:py-14 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10 lg:py-8`}>
          <div>
            <h1 className="text-[clamp(2rem,10.4vw,2.75rem)] font-semibold leading-[1.04] sm:text-7xl lg:text-[3.25rem] xl:text-[4rem]">
              <span className={styles.line}><span>Urusan lab</span></span>{" "}
              <span className={styles.line}><span><span className={styles.marker}>beres</span> sebelum</span></span>{" "}
              <span className={styles.line}><span>kelas mulai.</span></span>
            </h1>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed sm:mt-6 sm:text-xl">
              Cek jadwal, pinjam kunci, dan laporkan PC rusak dari HP. Dipakai mahasiswa dan asisten Laboratorium Komputer
              UNMUH Babel.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex">
              <Link href="/login" className="neo-btn inline-flex min-h-13 items-center justify-center gap-2 bg-orange px-4 text-dark sm:min-h-14 sm:px-8 sm:text-lg">
                Masuk <TbArrowRight aria-hidden="true" className="size-5" />
              </Link>
              <a href="#akses" className="neo-btn inline-flex min-h-13 items-center justify-center whitespace-nowrap bg-white px-2 sm:min-h-14 sm:px-8 sm:text-lg">
                Ajukan akses
              </a>
            </div>
          </div>
          <LabStory />
        </section>

        <div aria-hidden="true" className="overflow-hidden border-y-[3px] border-dark bg-dark py-3 text-white sm:py-4">
          <div className={styles.tape}>
            {[0, 1, 2, 3].map((copy) => (
              <div key={copy} className="flex">
                {tape.map((item) => (
                  <span key={item} className="flex items-center whitespace-nowrap font-heading text-lg font-semibold sm:text-2xl">
                    {item}
                    <span className="mx-4 size-3 sm:mx-6 sm:size-4 rotate-45 bg-orange" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="alur" className="scroll-mt-16 border-b-[3px] border-dark bg-white py-14 sm:py-20 lg:py-24">
          <div className={container}>
            <h2 className={sectionTitle}>Satu sesi lab, dari datang sampai pulang</h2>
            <SessionSteps />
          </div>
        </section>

        <section id="peran" className="scroll-mt-16 bg-steel-blue py-14 text-white sm:py-20 lg:py-24">
          <div className={container}>
            <h2 className={sectionTitle}>Yang kamu lihat sesuai tugasmu</h2>
            <div className="mt-7 sm:mt-10">
              <RoleTabs />
            </div>
          </div>
        </section>

        <section id="akses" className="scroll-mt-16 border-t-[3px] border-dark py-14 sm:py-20 lg:py-24">
          <div className={`${container} grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20`}>
            <div>
              <h2 className={sectionTitle}>Belum punya akun?</h2>
              <p className="mt-5 max-w-[44ch] sm:text-lg leading-relaxed">
                Akun mahasiswa dan asisten dibuat oleh admin lab. Untuk keperluan lain, pilih pengajuan yang sesuai.
              </p>
              <p className="mt-4 max-w-[44ch] sm:text-lg leading-relaxed">
                Sudah mengajukan?{" "}
                <Link href="/register" className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4 hover:decoration-orange">
                  Cek status dengan kode pengajuan
                </Link>
              </p>
            </div>
            <ul className="border-t-[3px] border-dark">
              {accessPaths.map((path, index) => (
                <Rise as="li" key={path.title} delay={index * 0.07} className="border-b-[3px] border-dark">
                  <Link href={path.href} className={`${styles.fill} group flex items-center justify-between gap-6 px-2 py-4 sm:px-4 sm:py-6`}>
                    <span>
                      <span className="block font-heading text-xl font-semibold sm:text-2xl">{path.title}</span>
                      <span className="mt-1 block leading-relaxed">{path.text}</span>
                    </span>
                    <TbArrowRight aria-hidden="true" className="size-7 shrink-0 transition-transform group-hover:translate-x-2 motion-reduce:transition-none" />
                  </Link>
                </Rise>
              ))}
            </ul>
          </div>
        </section>

        <section className="overflow-hidden border-t-[3px] border-dark bg-orange">
          <div className={`${container} grid gap-9 pt-14 sm:grid-cols-[1.3fr_1fr] sm:items-center sm:pt-16`}>
            <div className="sm:pb-20">
              <h2 className={sectionTitle}>Simpan LabKom di HP</h2>
              <p className="mt-5 max-w-[42ch] sm:text-lg leading-relaxed">
                Ada aplikasi Android untuk memindai QR dan melihat jadwal. Di iPhone, buka LabKom lewat browser.
              </p>
              <Link href="/download" className="neo-btn mt-8 inline-flex min-h-14 items-center gap-2 bg-white px-6 text-lg">
                <TbBrandAndroid aria-hidden="true" className="size-6" /> Unduh untuk Android
              </Link>
            </div>
            <Rise distance={220} className="mx-auto -mb-8 sm:self-end">
            <div aria-hidden="true" className="h-72 w-60 rounded-t-[2rem] border-[3px] border-b-0 border-dark bg-dark p-2 pb-0 sm:h-96 sm:w-64">
              <div className="flex h-full flex-col items-center rounded-t-3xl bg-secondary px-5 pt-8 text-center">
                <p className="font-heading text-xl font-semibold">Pindai QR</p>
                <div className="relative mt-5 flex size-40 items-center justify-center">
                  <span className="absolute left-0 top-0 size-8 border-l-4 border-t-4 border-dark" />
                  <span className="absolute right-0 top-0 size-8 border-r-4 border-t-4 border-dark" />
                  <span className="absolute bottom-0 left-0 size-8 border-b-4 border-l-4 border-dark" />
                  <span className="absolute bottom-0 right-0 size-8 border-b-4 border-r-4 border-dark" />
                  <TbQrcode className="size-28" />
                  <span className={`${styles.laser} absolute inset-x-0 top-1 h-1 bg-orange`} />
                </div>
                <p className="mt-6 hidden text-sm sm:block">Arahkan kamera ke QR di PC atau kunci lab</p>
              </div>
            </div>
            </Rise>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-dark bg-dark text-white">
        <div className={`${container} grid gap-7 py-10 md:gap-10 md:py-14 md:grid-cols-[1.4fr_1fr_1fr]`}>
          <div className="flex items-start gap-4">
            <Image src="/icons/labkom-app-icon-192.png" alt="" width={64} height={64} className="rounded-lg" />
            <p className="max-w-[30ch] leading-relaxed">
              <strong className="font-heading text-xl font-semibold">LabKom</strong>
              <br />
              Laboratorium Komputer Universitas Muhammadiyah Bangka Belitung
            </p>
          </div>
          <nav aria-label="Tautan footer">
            <ul className="grid grid-cols-2 md:grid-cols-1">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <address className="not-italic leading-relaxed">
            Gedung Fakultas Teknik, Lantai 4
            <br />
            <a href="mailto:labkom@unmuhbabel.ac.id" className="inline-flex min-h-11 items-center underline underline-offset-4">
              labkom@unmuhbabel.ac.id
            </a>
            <br />
            <a href="https://instagram.com/labkom_unmuhbabel" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
              Instagram @labkom_unmuhbabel
            </a>
          </address>
        </div>
        <p className={`${container} pb-[calc(2rem+env(safe-area-inset-bottom))] text-sm`}>
          &copy; {new Date().getFullYear()} LabKom UNMUH Babel
        </p>
      </footer>
    </div>
  );
}
