import pool from "@/lib/db";
import { type NextRequest } from "next/server";
import { RowDataPacket, ResultSetHeader } from "mysql2";

interface AnggotaRow extends RowDataPacket {
  id: number;
  nama: string;
}

interface TransaksiRow extends RowDataPacket {
  id: number;
  nama: string;
  jenis: "pemasukan" | "pengeluaran";
  nominal: number;
  keterangan: string | null;
  tanggal: string;
}

// GET /api/transaksi — returns all transactions (newest first)
export async function GET() {
  try {
    const [rows] = await pool.query<TransaksiRow[]>(`
      SELECT t.id, a.nama, t.jenis, t.nominal, t.keterangan, t.tanggal
      FROM transaksi t
      JOIN anggota a ON a.id = t.id_anggota
      ORDER BY t.tanggal DESC, t.id DESC
    `);

    return Response.json({ data: rows });
  } catch (error: unknown) {
    console.error("Error in GET /api/transaksi:", error);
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

// POST /api/transaksi — insert a new transaction
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { id_anggota, jenis, nominal, keterangan } = body;

    // Validation
    if (!id_anggota || !jenis || !nominal) {
      return Response.json(
        { error: "Field id_anggota, jenis, dan nominal wajib diisi." },
        { status: 400 }
      );
    }

    if (!["pemasukan", "pengeluaran"].includes(jenis)) {
      return Response.json(
        { error: "Jenis harus 'pemasukan' atau 'pengeluaran'." },
        { status: 400 }
      );
    }

    if (Number(nominal) <= 0) {
      return Response.json(
        { error: "Nominal harus lebih dari 0." },
        { status: 400 }
      );
    }

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO transaksi (id_anggota, jenis, nominal, keterangan) VALUES (?, ?, ?, ?)`,
      [id_anggota, jenis, nominal, keterangan || null]
    );

    return Response.json(
      { message: "Catatan berhasil disimpan!", id: result.insertId },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Error in POST /api/transaksi:", error);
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
