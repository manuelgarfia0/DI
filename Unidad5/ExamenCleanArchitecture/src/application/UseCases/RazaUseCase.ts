import { inject, injectable } from "inversify";
import { TYPES } from "../../core/types";
import { Raza } from "../../domain/Entities/Raza";
import { IRazaRepository } from "../../domain/Interfaces/Repositories/IRazaRepository";
import { IRazaUseCase } from "./Interfaces/IRazaUseCase";

@injectable()
export class RazaUseCase implements IRazaUseCase {
  constructor(
    @inject(TYPES.IRazaRepository)
    private readonly _razaRepository: IRazaRepository
  ) {}

  public async getRaza(): Promise<Raza[]> {
    return this._razaRepository.getRazas();
  }
}
