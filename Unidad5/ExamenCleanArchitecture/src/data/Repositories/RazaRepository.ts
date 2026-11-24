import { injectable } from "inversify";
import { Raza } from "../../domain/Entities/Raza";
import { IRazaRepository } from "../../domain/Interfaces/Repositories/IRazaRepository";

@injectable()
export class RazaRepository implements IRazaRepository {
  private readonly _razas: Raza[] = [
    new Raza("Pura Raza Española (PRE)", 1),
    new Raza("Hispano-Árabe", 2),
    new Raza("Árabe", 3),
    new Raza("Pura Sangre Inglés", 4),
    new Raza("Lusitano", 5),
    new Raza("Frisón", 6),
    new Raza("Cuarto de Milla", 7),
  ];

  public async getRazas(): Promise<Raza[]> {
    return this._razas.map((raza) => new Raza(raza.nombre, raza.id));
  }
}
