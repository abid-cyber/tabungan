"use client";

import { useState } from "react";

interface AnggotaOption {
  id: number;
  nama: string;
}

export default function CatatPage() {
  const [anggotaList, setAnggotaList] = useState<AnggotaOption[]>([
    { id: 1, nama: "Andini Zakira" },
    { id: 2, nama: "Abid Mustaghfirin" },
  ]);
  const [idAnggota, setIdAnggota] = useState("");
  const [jenis, setJenis] = useState<"pemasukan" | "pengeluaran">("pemasukan");
  const [nominal, setNominal] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idAnggota || !nominal) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/transaksi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id_anggota: Number(idAnggota),
          jenis,
          nominal: Number(nominal),
          keterangan: keterangan.trim() || null,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setMessage(json.error || "Gagal menyimpan.");
        setMessageType("error");
      } else {
        setMessage("✅ " + json.message);
        setMessageType("success");
        // Reset form
        setIdAnggota("");
        setJenis("pemasukan");
        setNominal("");
        setKeterangan("");
      }
    } catch (err: unknown) {
      setMessage("Terjadi kesalahan koneksi.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ textAlign: "center" }}>
        <h1 className="page-title">Catat Transaksi</h1>
        <p className="page-subtitle">Input uang masuk atau keluar</p>
      </div>

      <div className="form-container">
        {message && (
          <div className={`alert ${messageType === "success" ? "alert-success" : "alert-error"}`}>
            {message}
          </div>
        )}

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            {/* Pilih Nama */}
            <div className="form-group">
              <label className="form-label" htmlFor="select-anggota">
                Pilih Nama
              </label>
              <select
                id="select-anggota"
                className="form-select"
                value={idAnggota}
                onChange={(e) => setIdAnggota(e.target.value)}
                required
              >
                <option value="" disabled>
                  — Pilih anggota —
                </option>
                {anggotaList.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.nama}
                  </option>
                ))}
              </select>
            </div>

            {/* Pilih Aksi */}
            <div className="form-group">
              <label className="form-label">Pilih Aksi</label>
              <div className="radio-group">
                <div className="radio-option">
                  <input
                    type="radio"
                    id="radio-nabung"
                    name="jenis"
                    value="pemasukan"
                    checked={jenis === "pemasukan"}
                    onChange={() => setJenis("pemasukan")}
                  />
                  <label htmlFor="radio-nabung" className="radio-label">
                    💰 Nabung
                  </label>
                </div>
                <div className="radio-option">
                  <input
                    type="radio"
                    id="radio-tarik"
                    name="jenis"
                    value="pengeluaran"
                    checked={jenis === "pengeluaran"}
                    onChange={() => setJenis("pengeluaran")}
                  />
                  <label htmlFor="radio-tarik" className="radio-label">
                    🏧 Tarik Tunai
                  </label>
                </div>
              </div>
            </div>

            {/* Nominal */}
            <div className="form-group">
              <label className="form-label" htmlFor="input-nominal">
                Nominal
              </label>
              <div className="input-currency-wrapper">
                <span className="currency-prefix">Rp</span>
                <input
                  type="number"
                  id="input-nominal"
                  className="form-input"
                  placeholder="50000"
                  min="1"
                  value={nominal}
                  onChange={(e) => setNominal(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Keterangan */}
            <div className="form-group">
              <label className="form-label" htmlFor="input-keterangan">
                Keterangan <span style={{ fontWeight: 400, color: "var(--text-muted)" }}>(opsional)</span>
              </label>
              <input
                type="text"
                id="input-keterangan"
                className="form-input"
                placeholder="Contoh: Cash di kampus, Transfer BCA..."
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? "Menyimpan..." : "💾 Simpan Catatan"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
