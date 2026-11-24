import { Caballo } from "../../../domain/Entities/Caballos";

export interface ICaballoUseCase {
  getCaballoPorFecha(fecha?: Date): Promise<Caballo[]>;
  actualizarCaballo(id: number, idRaza: number): Promise<boolean>;
}
