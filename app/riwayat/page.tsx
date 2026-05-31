"use client";

import { useEffect, useState } from "react";
import TableRiwayat from "@/components/TableRiwayat";

interface Transaksi {
  id: number;
  nama: string;
  jenis: "pemasukan" | "pengeluaran";
  nominal: number;
  keterangan: string | null;
  tanggal: string;
}

export default function RiwayatPage() {
  const [data, setData] = useState<Transaksi[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/transaksi")
      .then((res) => {
        if (!res.ok) {
          return res.json().then((json) => {
            throw new Error(json.error || `HTTP error! status: ${res.status}`);
          });
        }
        return res.json();
      })
      .then((json) => {
        setData(json.data || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Riwayat Transaksi</h1>
        <p className="page-subtitle">Semua catatan uang masuk dan keluar</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton skeleton-row" />
          ))}
        </div>
      ) : (
        <TableRiwayat data={data} />
      )}
    </div>
  );
}
