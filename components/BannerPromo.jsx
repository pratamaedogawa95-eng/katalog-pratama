"use client";

import { useState } from "react";
import { toko } from "@/lib/toko";

export default function BannerPromo({ banner = null }) {
  const [tampil, setTampil] = useState(true);

  if (!tampil) return null;

  // Gunakan data dari banner Supabase jika tersedia, atau fallback ke default
  const judul = banner?.judul || "Pesan Lebih Mudah & Hemat Langsung via WhatsApp!";
  const teks =
    banner?.teks ||
    "Gunakan fitur Keranjang Belanja untuk memesan beberapa varian sekaligus tanpa perlu chat berulang-ulang.";
  const fotoUrl = banner?.foto_url || null;
  const linkTautan =
    banner?.tautan ||
    `https://wa.me/${toko.nomorWhatsApp}?text=${encodeURIComponent(
      `Halo ${toko.nama}, saya ingin tanya info promo: ${judul}`
    )}`;

  return (
    <div className="relative mb-6 overflow-hidden rounded-2xl border border-utama/25 bg-gradient-to-r from-utama/15 via-permukaan to-utama/5 p-4 sm:p-5 shadow-xs">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 sm:gap-4">
          {fotoUrl ? (
            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-garis bg-permukaan sm:h-20 sm:w-28 shadow-2xs">
              <img
                src={fotoUrl}
                alt={judul}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ) : (
            <span className="text-3xl sm:text-4xl shrink-0">🎉</span>
          )}
          <div className="min-w-0 flex-1">
            <div className="inline-block rounded-md bg-utama px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase text-white shadow-xs">
              Promo Spesial Hari Ini
            </div>
            <h3 className="mt-1 text-base font-bold text-teks sm:text-lg">
              {judul}
            </h3>
            {teks && (
              <p className="mt-0.5 text-xs text-teks-lembut sm:text-sm">
                {teks}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <a
            href={linkTautan}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-utama px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-utama-gelap"
          >
            {banner?.tautan ? "Lihat Promo" : "Tanya Promo"}
          </a>
          <button
            type="button"
            onClick={() => setTampil(false)}
            className="rounded-lg p-1.5 text-teks-lembut hover:bg-permukaan hover:text-teks transition"
            aria-label="Tutup banner promo"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
