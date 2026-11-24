import "reflect-metadata";
import { Container } from "inversify";
import { CaballoUseCase } from "../application/UseCases/CaballoUseCase";
import { ICaballoUseCase } from "../application/UseCases/Interfaces/ICaballoUseCase";
import { IRazaUseCase } from "../application/UseCases/Interfaces/IRazaUseCase";
import { RazaUseCase } from "../application/UseCases/RazaUseCase";
import { CaballoRepository } from "../data/Repositories/CaballoRepository";
import { RazaRepository } from "../data/Repositories/RazaRepository";
import { ICaballoRepository } from "../domain/Interfaces/Repositories/ICaballoRepository";
import { IRazaRepository } from "../domain/Interfaces/Repositories/IRazaRepository";
import { CaballosVM } from "../presentation/ViewModel/CaballosVM";
import { TYPES } from "./types";

const container = new Container();

// Data layer (Repositories)
container
  .bind<ICaballoRepository>(TYPES.ICaballoRepository)
  .to(CaballoRepository)
  .inSingletonScope();

container
  .bind<IRazaRepository>(TYPES.IRazaRepository)
  .to(RazaRepository)
  .inSingletonScope();

// Application layer (Use Cases)
container.bind<ICaballoUseCase>(TYPES.ICaballoUseCase).to(CaballoUseCase);
container.bind<IRazaUseCase>(TYPES.IRazaUseCase).to(RazaUseCase);

// Presentation layer (ViewModels)
container.bind<CaballosVM>(TYPES.CaballosVM).to(CaballosVM);

export { container };
