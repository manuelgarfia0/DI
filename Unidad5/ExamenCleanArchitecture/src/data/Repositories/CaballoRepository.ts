import { injectable } from "inversify";
import { Caballo, GeneroAnimal } from "../../domain/Entities/Caballos";
import { ICaballoRepository } from "../../domain/Interfaces/Repositories/ICaballoRepository";

interface CaballoRecord {
  id: number;
  nombre: string;
  genero: GeneroAnimal;
  fechaDeEntrega: Date;
  idRaza: number | null;
}

function crearFechaRelativa(diasOffset: number): Date {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + diasOffset);
  return fecha;
}

function esMismaFecha(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

@injectable()
export class CaballoRepository implements ICaballoRepository {
  private _caballos: CaballoRecord[] = [
    // Llegados hoy, sin raza asignada (deben aparecer en el listado)
    {
      id: 1,
      nombre: "Relámpago",
      genero: "Caballo",
      fechaDeEntrega: crearFechaRelativa(0),
      idRaza: null,
    },
    {
      id: 2,
      nombre: "Estrella",
      genero: "Yegua",
      fechaDeEntrega: crearFechaRelativa(0),
      idRaza: null,
    },
    {
      id: 3,
      nombre: "Duque",
      genero: "Caballo",
      fechaDeEntrega: crearFechaRelativa(0),
      idRaza: null,
    },
    {
      id: 4,
      nombre: "Luna",
      genero: "Yegua",
      fechaDeEntrega: crearFechaRelativa(0),
      idRaza: null,
    },
    {
      id: 5,
      nombre: "Tornado",
      genero: "Caballo",
      fechaDeEntrega: crearFechaRelativa(0),
      idRaza: null,
    },
    {
      id: 6,
      nombre: "Brisa",
      genero: "Yegua",
      fechaDeEntrega: crearFechaRelativa(0),
      idRaza: null,
    },
    // Llegado hoy, pero ya tiene raza asignada (el UseCase debe filtrarlo)
    {
      id: 7,
      nombre: "Sultán",
      genero: "Caballo",
      fechaDeEntrega: crearFechaRelativa(0),
      idRaza: 1,
    },
    // Llegado ayer (el repositorio debe filtrarlo por fecha)
    {
      id: 8,
      nombre: "Alba",
      genero: "Yegua",
      fechaDeEntrega: crearFechaRelativa(-1),
      idRaza: null,
    },
  ];

  public async getCaballosPorFecha(fecha: Date = new Date()): Promise<Caballo[]> {
    return this._caballos
      .filter((registro) => esMismaFecha(registro.fechaDeEntrega, fecha))
      .map(
        (registro) =>
          new Caballo(
            registro.nombre,
            registro.genero,
            new Date(registro.fechaDeEntrega),
            registro.id,
            registro.idRaza
          )
      );
  }

  public async actualizarCaballo(id: number, idRaza: number): Promise<boolean> {
    const registro = this._caballos.find((c) => c.id === id);
    if (!registro || registro.idRaza !== null) {
      return false;
    }

    registro.idRaza = idRaza;
    return true;
  }
}
