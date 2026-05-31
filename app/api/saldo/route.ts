import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";

interface SaldoRow extends RowDataPacket {
  nama: string;
  saldo: number;
}

// GET /api/saldo — returns balance per member + grand total
export async function GET() {
  try {
    const [rows] = await pool.query<SaldoRow[]>(`
      SELECT
        a.nama,
        COALESCE(
          SUM(CASE WHEN t.jenis = 'pemasukan' THEN t.nominal ELSE 0 END) -
          SUM(CASE WHEN t.jenis = 'pengeluaran' THEN t.nominal ELSE 0 END),
          0
        ) AS saldo
      FROM anggota a
      LEFT JOIN transaksi t ON t.id_anggota = a.id
      GROUP BY a.id, a.nama
      ORDER BY a.id
    `);

    const grandTotal = rows.reduce((sum, r) => sum + Number(r.saldo), 0);

    return Response.json({
      anggota: rows.map((r) => ({ nama: r.nama, saldo: Number(r.saldo) })),
      grandTotal,
    });
  } catch (error: unknown) {
    console.error("Error in GET /api/saldo:", error);
    let message = "Unknown error";
    
    if (error && typeof error === "object" && "errors" in error && Array.isArray((error as any).errors)) {
      message = (error as any).errors.map((e: any) => e.message || String(e)).join(", ");
    } else if (error instanceof Error) {
      message = error.message;
    } else if (error && typeof error === "object") {
      message = (error as any).message || JSON.stringify(error);
    } else if (error) {
      message = String(error);
    }
    
    // Provide a helpful tip for common connection/database setup issues
    if (message.includes("ECONNREFUSED") || message.includes("ENOTFOUND")) {
      message = `Gagal terhubung ke MySQL (${message}). Pastikan MySQL di Laragon sudah di-Start/dinyalakan.`;
    } else if (message.includes("ER_BAD_DB_ERROR") || message.includes("Unknown database")) {
      message = `Database 'catatan_tabungan' belum dibuat. Silakan buat database 'catatan_tabungan' di phpMyAdmin dan jalankan skema tabelnya.`;
    }
    
    return Response.json({ error: message }, { status: 500 });
  }
}
