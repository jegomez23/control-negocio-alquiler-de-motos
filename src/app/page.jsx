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

export default async function Home() {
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
      <section className="overflow-hidden rounded-[2.4rem] border border-white/10 bg-[linear-gradient(135deg,rgba(24,24,27,0.92),rgba(24,24,27,0.72)),radial-gradient(circle_at_top_right,rgba(250,204,21,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.18),transparent_24%)] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)] md:p-8">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-yellow-300">
              Dashboard General
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Toda la operacion de alquiler en un mismo panel.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-300 md:text-base">
              Visualiza el inventario, los clientes, los alquileres activos y los pagos con una interfaz mas clara, mas premium y enfocada en gestion diaria.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:w-[24rem]">
            <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.05] p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                Motos disponibles
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">{libres.length}</p>
            </div>
            <div className="rounded-[1.8rem] border border-yellow-400/20 bg-yellow-400/10 p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-yellow-200/70">
                Contratos activos
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">{alquileres.length}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total motos" value={motos.length} accent="yellow" />
        <StatCard label="Libres" value={libres.length} accent="zinc" />
        <StatCard label="Alquiladas" value={alquiladas.length} accent="orange" />
        <StatCard label="Clientes" value={clientes.length} accent="zinc" />
        <StatCard label="Pagos" value={pagos.length} accent="yellow" />
      </div>

      <DataTable
        title="Motos"
        description="Inventario completo de motos registradas en el sistema."
        rows={mapMotosRows(motos)}
      />

      <DataTable
        title="Clientes"
        description="Base de clientes disponible para nuevas reservas y seguimiento."
        rows={mapClientesRows(clientes)}
      />

      <DataTable
        title="Alquileres"
        description="Relacion entre cliente, moto, fechas y cobros asociados."
        rows={mapAlquileresRows(alquileres)}
      />

      <DataTable
        title="Pagos"
        description="Historial de pagos conectado con cada alquiler registrado."
        rows={mapPagosRows(pagos)}
      />
    </section>
  );
}
