
export interface GrupoMusical {
  nombre: string;
  anio: number;
  activo: boolean;
  genero: string;
}
    const POP_ROCK = "🎵 Pop Rock";
    const ROCK = "🎸 Rock";
    const HARD_ROCK = "🤘 Hard Rock";
    const CLASICA = "🎼 Clásica";

    const grupos: GrupoMusical[] = [
  { nombre: "The Beatles", anio: 1960, activo: true, genero: POP_ROCK },
  { nombre: "Queen", anio: 1970, activo: false, genero: ROCK },
  { nombre: "AC DC", anio: 1973, activo: true, genero: HARD_ROCK },
  { nombre: "Ludwig van Beethoven", anio: 1770, activo: false, genero: CLASICA },
  { nombre: "The Rolling Stones", anio: 1962, activo: true, genero: ROCK },
];
export function gruposEjercicio() {
grupos.forEach((grupo) => {
  console.log(
    `%c${grupo.nombre}`,
    "font-size: 20px; font-weight: bold; background: green; color: white; padding: 4px;"
  );

  console.log(`Año: ${grupo.anio}`);
  console.log(`Activo: ${grupo.activo}`);
  console.log(`Género: ${grupo.genero}`);
  console.log("-----------------------------");
});
}
