import { inject, injectable } from "inversify";
import { TYPES } from "../../core/types";
import { Caballo } from "../../domain/Entities/Caballos";
import { ICaballoRepository } from "../../domain/Interfaces/Repositories/ICaballoRepository";
import { ICaballoUseCase } from "./Interfaces/ICaballoUseCase";

@injectable()
export class CaballoUseCase implements ICaballoUseCase {
  constructor(
    @inject(TYPES.ICaballoRepository)
    private readonly _caballoRepository: ICaballoRepository
  ) {}

  public async getCaballoPorFecha(fecha: Date = new Date()): Promise<Caballo[]> {
    const caballos = await this._caballoRepository.getCaballosPorFecha(fecha);
    return caballos.filter((caballo) => !caballo.tieneRazaAsignada());
  }

  public async actualizarCaballo(id: number, idRaza: number): Promise<boolean> {
    if (id <= 0 || idRaza <= 0) {
      return false;
    }

    return this._caballoRepository.actualizarCaballo(id, idRaza);
  }
}
