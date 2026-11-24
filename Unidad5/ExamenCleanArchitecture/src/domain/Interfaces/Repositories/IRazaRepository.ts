import { Raza } from "../../Entities/Raza";

export interface IRazaRepository {
  getRazas(): Promise<Raza[]>;
}
