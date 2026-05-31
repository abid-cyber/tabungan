interface CardSaldoProps {
  nama: string;
  saldo: number;
  variant?: "default" | "primary";
}

export default function CardSaldo({ nama, saldo, variant = "default" }: CardSaldoProps) {
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(saldo);

  return (
    <div className={`card-saldo ${variant === "primary" ? "card-saldo-primary" : ""}`}>
      <p className="card-saldo-label">{nama}</p>
      <p className="card-saldo-value">{formatted}</p>
    </div>
  );
}
