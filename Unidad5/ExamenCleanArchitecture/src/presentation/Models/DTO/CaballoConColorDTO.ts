import { makeAutoObservable } from "mobx";

const COLOR_CABALLO = "#FFFFFF";
const COLOR_YEGUA = "#D6EAFF";

export class CaballoConColorDTO {
  private readonly _id: number;
  private readonly _nombre: string;
  private readonly _genero: string;
  private _idRazaSeleccionada: number | null;
  private _color: string;

  constructor(
    id: number,
    nombre: string,
    genero: string,
    idRazaSeleccionada: number | null = null,
    color?: string
  ) {
    this._id = id;
    this._nombre = nombre;
    this._genero = genero;
    this._idRazaSeleccionada = idRazaSeleccionada;
    this._color = color ?? this.asignarColor();
    makeAutoObservable(this);
  }

  public get id(): number {
    return this._id;
  }

  public get nombre(): string {
    return this._nombre;
  }

  public get genero(): string {
    return this._genero;
  }

  public get idRazaSeleccionada(): number | null {
    return this._idRazaSeleccionada;
  }

  public set idRazaSeleccionada(value: number | null) {
    this._idRazaSeleccionada = value;
  }

  public get color(): string {
    if (!this._color) {
      this._color = this.asignarColor();
    }
    return this._color;
  }

  private asignarColor(): string {
    return this._genero.trim().toLowerCase() === "yegua"
      ? COLOR_YEGUA
      : COLOR_CABALLO;
  }
}
