"use client";

import { useEffect, useState } from "react";
import CardSaldo from "@/components/CardSaldo";

interface AnggotaSaldo {
  nama: string;
  saldo: number;
}

interface SaldoData {
  anggota: AnggotaSaldo[];
  grandTotal: number;
}

export default function DashboardPage() {
  const [data, setData] = useState<SaldoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/saldo")
      .then((res) => {
        if (!res.ok) {
          return res.json().then((json) => {
            throw new Error(json.error || `HTTP error! status: ${res.status}`);
          });
        }
        return res.json();
      })
      .then((json) => {
        setData(json);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Rekap total tabungan saat ini</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="cards-grid">
          <div className="skeleton skeleton-card" />
          <div className="skeleton skeleton-card" />
          <div className="skeleton skeleton-card" />
        </div>
      ) : (
        data && (
          <div className="cards-grid">
            {data.anggota.map((a) => (
              <CardSaldo key={a.nama} nama={`Saldo ${a.nama}`} saldo={a.saldo} />
            ))}
            <CardSaldo
              nama="Total Uang"
              saldo={data.grandTotal}
              variant="primary"
            />
          </div>
        )
      )}
    </div>
  );
}
