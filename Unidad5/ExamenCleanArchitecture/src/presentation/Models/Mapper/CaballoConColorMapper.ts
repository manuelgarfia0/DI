import { Caballo } from "../../../domain/Entities/Caballos";
import { CaballoConColorDTO } from "../DTO/CaballoConColorDTO";

export class CaballoConColorMapper {
  public static toDTO(caballo: Caballo): CaballoConColorDTO {
    return new CaballoConColorDTO(
      caballo.id,
      caballo.nombre,
      caballo.genero,
      caballo.idRaza
    );
  }

  public static toDTOList(caballos: Caballo[]): CaballoConColorDTO[] {
    return caballos.map((caballo) => CaballoConColorMapper.toDTO(caballo));
  }
}
