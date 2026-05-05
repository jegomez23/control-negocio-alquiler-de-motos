function formatCellValue(value) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  if (typeof value === "boolean") {
    return value ? "Si" : "No";
  }

  return String(value);
}

function getCellTone(column, value) {
  if (column.includes("estado")) {
    return value === "Libre"
      ? "bg-emerald-500/12 text-emerald-300 ring-1 ring-emerald-400/20"
      : "bg-orange-500/12 text-orange-300 ring-1 ring-orange-400/20";
  }

  if (column.includes("metodo_pago")) {
    return "bg-sky-500/12 text-sky-300 ring-1 ring-sky-400/20";
  }

  return null;
}

function DataPill({ column, value }) {
  const tone = getCellTone(column, value);

  if (!tone) {
    return <span>{formatCellValue(value)}</span>;
  }

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${tone}`}>
      {formatCellValue(value)}
    </span>
  );
}

export default function DataTable({ title, description, rows }) {
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/50 shadow-[0_24px_70px_rgba(0,0,0,0.25)] backdrop-blur-sm">
      <div className="flex flex-col gap-2 border-b border-white/8 px-5 py-5 md:flex-row md:items-end md:justify-between md:px-6">
        <div>
          <h2 className="text-lg font-semibold text-white md:text-xl">{title}</h2>
          <p className="mt-1 text-sm text-zinc-400">{description}</p>
        </div>
        <div className="inline-flex w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
          {rows.length} registros
        </div>
      </div>

      {rows.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-white/[0.03]">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    className="border-b border-white/8 px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500 md:px-6"
                  >
                    {column.replaceAll("_", " ")}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={
                    row.id ??
                    row.id_moto ??
                    row.id_cliente ??
                    row.id_alquiler ??
                    row.id_pago ??
                    index
                  }
                  className="border-b border-white/6 transition-colors hover:bg-white/[0.03]"
                >
                  {columns.map((column) => (
                    <td
                      key={column}
                      className="px-5 py-4 align-middle text-zinc-200 md:px-6"
                    >
                      <DataPill column={column} value={row[column]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="px-6 py-12 text-sm text-zinc-400">
          No hay registros todavia.
        </div>
      )}
    </section>
  );
}

export function StatCard({ label, value, accent = "yellow" }) {
  const accents = {
    yellow:
      "from-yellow-400/18 via-amber-400/10 to-transparent border-yellow-400/18",
    orange:
      "from-orange-500/18 via-amber-500/10 to-transparent border-orange-400/18",
    zinc: "from-white/8 via-white/[0.03] to-transparent border-white/10",
  };

  return (
    <div
      className={`rounded-[1.8rem] border bg-gradient-to-br px-5 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.2)] ${
        accents[accent] ?? accents.zinc
      }`}
    >
      <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">
        {label}
      </p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <p className="text-4xl font-semibold leading-none text-white">{value}</p>
        <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-300">
          en vivo
        </span>
      </div>
    </div>
  );
}
