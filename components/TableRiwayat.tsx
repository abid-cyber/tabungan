interface Transaksi {
  id: number;
  nama: string;
  jenis: "pemasukan" | "pengeluaran";
  nominal: number;
  keterangan: string | null;
  tanggal: string;
}

interface TableRiwayatProps {
  data: Transaksi[];
}

export default function TableRiwayat({ data }: TableRiwayatProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (data.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">📭</span>
        <p>Belum ada catatan transaksi.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="riwayat-table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Nama</th>
            <th>Jenis</th>
            <th>Nominal</th>
            <th>Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item.id} className={index % 2 === 0 ? "row-even" : "row-odd"}>
              <td className="cell-date">{formatDate(item.tanggal)}</td>
              <td className="cell-nama">{item.nama}</td>
              <td>
                <span
                  className={`badge ${
                    item.jenis === "pemasukan" ? "badge-masuk" : "badge-keluar"
                  }`}
                >
                  {item.jenis === "pemasukan" ? "Nabung" : "Tarik"}
                </span>
              </td>
              <td
                className={`cell-nominal ${
                  item.jenis === "pemasukan" ? "nominal-masuk" : "nominal-keluar"
                }`}
              >
                {item.jenis === "pemasukan" ? "+" : "-"}
                {formatCurrency(item.nominal)}
              </td>
              <td className="cell-keterangan">{item.keterangan || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
