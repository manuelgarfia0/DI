import { Raza } from "../../../domain/Entities/Raza";

export interface IRazaUseCase {
  getRaza(): Promise<Raza[]>;
}
