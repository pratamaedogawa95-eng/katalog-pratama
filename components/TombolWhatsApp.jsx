"use client";

import { toko } from "@/lib/toko";
import { formatRupiah } from "@/lib/format";
import { catatKlikWhatsApp } from "@/app/produk/actions";

export default function TombolWhatsApp({ produk, nomorWhatsApp }) {
  if (!produk) return null;

  const noWa = nomorWhatsApp || toko.nomorWhatsApp;
  const pesan = `Halo, saya ingin memesan ${produk.nama} seharga ${formatRupiah(produk.harga)}.`;
  const linkWhatsApp = `https://wa.me/${noWa}?text=${encodeURIComponent(pesan)}`;

  const handleClick = async () => {
    try {
      await catatKlikWhatsApp(produk.id);
    } catch {}
  };

  return (
    <a
      href={linkWhatsApp}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="inline-flex w-full items-center justify-center rounded-lg bg-utama px-5 py-3 font-semibold text-white hover:bg-utama-gelap sm:w-auto"
    >
      Pesan via WhatsApp
    </a>
  );
}
