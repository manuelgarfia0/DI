export type GeneroAnimal = "Caballo" | "Yegua";

export class Caballo {
  private _id: number;
  private _nombre: string;
  private _genero: GeneroAnimal | string;
  private _fechaDeEntrega: Date;
  private _idRaza: number | null;

  constructor(
    nombre: string,
    genero: GeneroAnimal | string,
    fechaDeEntrega: Date,
    id: number = 0,
    idRaza: number | null = null
  ) {
    this._id = id;
    this._nombre = nombre;
    this._genero = genero;
    this._fechaDeEntrega = fechaDeEntrega;
    this._idRaza = idRaza;
  }

  public get id(): number {
    return this._id;
  }

  public get nombre(): string {
    return this._nombre;
  }

  public set nombre(value: string) {
    this._nombre = value;
  }

  public get genero(): GeneroAnimal | string {
    return this._genero;
  }

  public set genero(value: GeneroAnimal | string) {
    this._genero = value;
  }

  public get fechaDeEntrega(): Date {
    return this._fechaDeEntrega;
  }

  public set fechaDeEntrega(value: Date) {
    this._fechaDeEntrega = value;
  }

  public get idRaza(): number | null {
    return this._idRaza;
  }

  public tieneRazaAsignada(): boolean {
    return this._idRaza !== null && this._idRaza > 0;
  }
}
