import DataTable, { StatCard } from "@/components/data-table";
import { connection } from "next/server";
import { getMotos, mapMotosRows, splitMotosByStatus } from "@/lib/rental-data";

export default async function Motos() {
  await connection();

  const motos = await getMotos();
  const { libres, alquiladas } = splitMotosByStatus(motos);

  return (
    <section className="space-y-8 px-4 py-6 md:space-y-10 md:px-8 md:py-8 xl:px-10">
      <section className="rounded-[2.4rem] border border-white/10 bg-[linear-gradient(135deg,rgba(24,24,27,0.9),rgba(24,24,27,0.68)),radial-gradient(circle_at_top_right,rgba(250,204,21,0.16),transparent_28%)] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.3)] md:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-yellow-300">
          Inventario
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Motos listas para operar.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-300 md:text-base">
          Un inventario claro, con foco en disponibilidad, identificacion rapida y control de estado.
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total registradas" value={motos.length} accent="yellow" />
        <StatCard label="Libres" value={libres.length} accent="zinc" />
        <StatCard label="Alquiladas" value={alquiladas.length} accent="orange" />
      </div>

      <DataTable
        title="Motos registradas"
        description="Listado completo del parque de motos disponible en la empresa."
        rows={mapMotosRows(motos)}
      />
    </section>
  );
}
