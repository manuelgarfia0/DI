import { Caballo } from "../../Entities/Caballos";

export interface ICaballoRepository {
  getCaballosPorFecha(fecha?: Date): Promise<Caballo[]>;
  actualizarCaballo(id: number, idRaza: number): Promise<boolean>;
}
