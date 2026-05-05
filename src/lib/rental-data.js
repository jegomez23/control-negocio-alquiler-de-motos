import { supabase } from "@/lib/supabaseClient";

function formatDate(value) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("es-ES").format(new Date(value));
}

function formatMoney(value) {
  if (value === null || value === undefined) {
    return "-";
  }

  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(Number(value));
}

export async function getMotos() {
  const { data, error } = await supabase
    .from("motos")
    .select("id_moto, modelo, matricula, estado")
    .order("id_moto");

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getClientes() {
  const { data, error } = await supabase
    .from("clientes")
    .select("id_cliente, nombre, dni_pasaporte, telefono")
    .order("id_cliente");

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getAlquileres() {
  const { data, error } = await supabase
    .from("alquileres")
    .select(
      `
        id_alquiler,
        fecha_inicio,
        fecha_fin_estimada,
        id_cliente,
        id_moto,
        clientes(nombre, dni_pasaporte, telefono),
        motos(modelo, matricula, estado),
        pagos(monto, metodo_pago)
      `
    )
    .order("id_alquiler");

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getPagos() {
  const { data, error } = await supabase
    .from("pagos")
    .select(
      `
        id_pago,
        monto,
        metodo_pago,
        id_alquiler,
        alquileres(
          fecha_inicio,
          fecha_fin_estimada,
          clientes(nombre),
          motos(modelo, matricula)
        )
      `
    )
    .order("id_pago");

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export function splitMotosByStatus(motos) {
  return motos.reduce(
    (acc, moto) => {
      if (moto.estado === "Alquilada") {
        acc.alquiladas.push(moto);
      } else {
        acc.libres.push(moto);
      }

      return acc;
    },
    { libres: [], alquiladas: [] }
  );
}

export function mapMotosRows(motos) {
  return motos.map((moto) => ({
    id_moto: moto.id_moto,
    modelo: moto.modelo,
    matricula: moto.matricula,
    estado: moto.estado,
  }));
}

export function mapClientesRows(clientes) {
  return clientes.map((cliente) => ({
    id_cliente: cliente.id_cliente,
    nombre: cliente.nombre,
    dni_pasaporte: cliente.dni_pasaporte,
    telefono: cliente.telefono,
  }));
}

export function mapAlquileresRows(alquileres) {
  return alquileres.map((alquiler) => ({
    id_alquiler: alquiler.id_alquiler,
    cliente: alquiler.clientes?.nombre ?? "-",
    documento: alquiler.clientes?.dni_pasaporte ?? "-",
    telefono: alquiler.clientes?.telefono ?? "-",
    moto: alquiler.motos?.modelo ?? "-",
    matricula: alquiler.motos?.matricula ?? "-",
    estado_moto: alquiler.motos?.estado ?? "-",
    fecha_inicio: formatDate(alquiler.fecha_inicio),
    fecha_fin_estimada: formatDate(alquiler.fecha_fin_estimada),
    monto_pagado:
      alquiler.pagos?.length > 0
        ? formatMoney(
            alquiler.pagos.reduce(
              (sum, pago) => sum + Number(pago.monto ?? 0),
              0
            )
          )
        : "-",
    metodo_pago:
      alquiler.pagos?.length > 0
        ? alquiler.pagos.map((pago) => pago.metodo_pago || "-").join(", ")
        : "-",
  }));
}

export function mapPagosRows(pagos) {
  return pagos.map((pago) => ({
    id_pago: pago.id_pago,
    id_alquiler: pago.id_alquiler,
    cliente: pago.alquileres?.clientes?.nombre ?? "-",
    moto: pago.alquileres?.motos?.modelo ?? "-",
    matricula: pago.alquileres?.motos?.matricula ?? "-",
    fecha_inicio: formatDate(pago.alquileres?.fecha_inicio),
    fecha_fin_estimada: formatDate(pago.alquileres?.fecha_fin_estimada),
    monto: formatMoney(pago.monto),
    metodo_pago: pago.metodo_pago ?? "-",
  }));
}
