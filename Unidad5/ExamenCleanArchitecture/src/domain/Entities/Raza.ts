export class Raza {
  private _id: number;
  private _nombre: string;

  constructor(nombre: string, id: number = 0) {
    this._id = id;
    this._nombre = nombre;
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
}
