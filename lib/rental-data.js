import { supabase } from "./supabase";

export async function getMotos() {
  const { data, error } = await supabase.from("motos").select("*");

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getAlquileres() {
  const { data, error } = await supabase.from("alquileres").select("*");

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export function splitMotosByRentalStatus(motos, alquileres) {
  const rentalKeys = ["moto_id", "id_moto", "motoId"];
  const motoKeys = ["id", "moto_id", "id_moto"];

  const rentedIds = new Set(
    alquileres
      .map((item) => {
        for (const key of rentalKeys) {
          if (item?.[key] !== undefined && item?.[key] !== null) {
            return item[key];
          }
        }

        return null;
      })
      .filter((value) => value !== null)
  );

  const libres = [];
  const alquiladas = [];

  for (const moto of motos) {
    const motoId = motoKeys.find(
      (key) => moto?.[key] !== undefined && moto?.[key] !== null
    );

    if (motoId && rentedIds.has(moto[motoId])) {
      alquiladas.push(moto);
      continue;
    }

    libres.push(moto);
  }

  return { libres, alquiladas };
}
