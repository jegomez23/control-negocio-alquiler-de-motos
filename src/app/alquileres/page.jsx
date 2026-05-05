import DataTable, { StatCard } from "@/components/data-table";
import { connection } from "next/server";
import {
  getAlquileres,
  getClientes,
  getMotos,
  getPagos,
  mapAlquileresRows,
  mapClientesRows,
  mapMotosRows,
  mapPagosRows,
  splitMotosByStatus,
} from "@/lib/rental-data";

export default async function Alquileres() {
  await connection();

  const [motos, alquileres, clientes, pagos] = await Promise.all([
    getMotos(),
    getAlquileres(),
    getClientes(),
    getPagos(),
  ]);
  const { libres, alquiladas } = splitMotosByStatus(motos);

  return (
    <section className="space-y-8 px-4 py-6 md:space-y-10 md:px-8 md:py-8 xl:px-10">
      <section className="rounded-[2.4rem] border border-white/10 bg-[linear-gradient(135deg,rgba(24,24,27,0.92),rgba(24,24,27,0.72)),radial-gradient(circle_at_top_right,rgba(249,115,22,0.16),transparent_28%)] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)] md:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-yellow-300">
          Operaciones
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Gestion de alquileres y caja.
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
          Consulta el estado del stock, revisa los contratos activos y sigue los pagos con una lectura mucho mas directa.
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Motos libres" value={libres.length} accent="zinc" />
        <StatCard
          label="Motos alquiladas"
          value={alquiladas.length}
          accent="orange"
        />
        <StatCard
          label="Registros de alquiler"
          value={alquileres.length}
          accent="yellow"
        />
        <StatCard label="Pagos" value={pagos.length} accent="yellow" />
      </div>

      <DataTable
        title="Motos libres"
        description="Unidades preparadas para salir a alquiler."
        rows={mapMotosRows(libres)}
      />

      <DataTable
        title="Motos alquiladas"
        description="Unidades actualmente comprometidas en contratos activos."
        rows={mapMotosRows(alquiladas)}
      />

      <DataTable
        title="Clientes"
        description="Personas vinculadas a la actividad comercial del negocio."
        rows={mapClientesRows(clientes)}
      />

      <DataTable
        title="Registros de alquiler"
        description="Cruce operativo entre cliente, moto, fechas y forma de cobro."
        rows={mapAlquileresRows(alquileres)}
      />

      <DataTable
        title="Pagos"
        description="Movimientos economicos asociados a cada alquiler."
        rows={mapPagosRows(pagos)}
      />
    </section>
  );
}
