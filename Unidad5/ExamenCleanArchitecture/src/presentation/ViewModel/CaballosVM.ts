import { inject, injectable } from "inversify";
import { makeAutoObservable, runInAction } from "mobx";
import { ICaballoUseCase } from "../../application/UseCases/Interfaces/ICaballoUseCase";
import { IRazaUseCase } from "../../application/UseCases/Interfaces/IRazaUseCase";
import { TYPES } from "../../core/types";
import { Raza } from "../../domain/Entities/Raza";
import { CaballoConColorDTO } from "../Models/DTO/CaballoConColorDTO";
import { CaballoConColorMapper } from "../Models/Mapper/CaballoConColorMapper";

@injectable()
export class CaballosVM {
  private readonly _fechaActual: Date = new Date();
  private _listadoCaballo: CaballoConColorDTO[] = [];
  private _listadoRaza: Raza[] = [];
  private _mensaje: string = "";
  private _numActualizaciones: number = 0;
  private _isLoading: boolean = false;

  constructor(
    @inject(TYPES.ICaballoUseCase)
    private readonly _caballoUseCase: ICaballoUseCase,
    @inject(TYPES.IRazaUseCase)
    private readonly _razaUseCase: IRazaUseCase
  ) {
    makeAutoObservable(this);
  }

  public get fechaActual(): Date {
    return this._fechaActual;
  }

  public get fechaActualFormateada(): string {
    return this._fechaActual.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  public get listadoCaballo(): CaballoConColorDTO[] {
    return this._listadoCaballo;
  }

  public set listadoCaballo(value: CaballoConColorDTO[]) {
    this._listadoCaballo = value;
  }

  public get listadoRaza(): Raza[] {
    return this._listadoRaza;
  }

  public set listadoRaza(value: Raza[]) {
    this._listadoRaza = value;
  }

  public get mensaje(): string {
    return this._mensaje;
  }

  public get numActualizaciones(): number {
    return this._numActualizaciones;
  }

  public get isLoading(): boolean {
    return this._isLoading;
  }

  public get cantidadSeleccionados(): number {
    return this._listadoCaballo.filter(
      (caballo) =>
        caballo.idRazaSeleccionada !== null && caballo.idRazaSeleccionada > 0
    ).length;
  }

  public async cargarDatos(): Promise<void> {
    runInAction(() => {
      this._isLoading = true;
    });

    try {
      const [caballos, razas] = await Promise.all([
        this._caballoUseCase.getCaballoPorFecha(this._fechaActual),
        this._razaUseCase.getRaza(),
      ]);

      runInAction(() => {
        this._listadoCaballo = CaballoConColorMapper.toDTOList(caballos);
        this._listadoRaza = razas;
      });
    } catch {
      runInAction(() => {
        this._mensaje = "Error al cargar los datos del cortijo.";
      });
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }

  public seleccionarRaza(idCaballo: number, idRaza: number | null): void {
    const caballo = this._listadoCaballo.find((c) => c.id === idCaballo);
    if (caballo) {
      caballo.idRazaSeleccionada = idRaza;
      this._mensaje = "";
    }
  }

  public async guardar(): Promise<void> {
    await this.actualizarRazas();
  }

  private async actualizarRazas(): Promise<void> {
    runInAction(() => {
      this._isLoading = true;
      this._mensaje = "";
    });

    try {
      let actualizados = 0;

      for (const caballo of this._listadoCaballo) {
        if (
          caballo.idRazaSeleccionada !== null &&
          caballo.idRazaSeleccionada > 0
        ) {
          const exito = await this._caballoUseCase.actualizarCaballo(
            caballo.id,
            caballo.idRazaSeleccionada
          );
          if (exito) {
            actualizados += 1;
          }
        }
      }

      const caballosPendientes =
        await this._caballoUseCase.getCaballoPorFecha(this._fechaActual);

      runInAction(() => {
        this._numActualizaciones = actualizados;
        this._listadoCaballo =
          CaballoConColorMapper.toDTOList(caballosPendientes);

        if (actualizados === 0) {
          this._mensaje =
            "No se ha seleccionado ninguna raza. Seleccione al menos una antes de guardar.";
        } else if (actualizados === 1) {
          this._mensaje = "Se ha actualizado 1 registro correctamente.";
        } else {
          this._mensaje = `Se han actualizado ${actualizados} registros correctamente.`;
        }
      });
    } catch {
      runInAction(() => {
        this._mensaje = "Ocurrió un error al actualizar las razas.";
      });
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }
}
