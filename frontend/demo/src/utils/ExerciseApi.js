import { SAMPLE_EXERCISES } from "./sampleExercises";

// La demo funciona en el navegador con datos incluidos en la app:
// no requiere una clave, una API externa ni un servidor propio.
export function fetchExercises({ type, muscle, difficulty, equipments = [] }) {
  const equipoSeleccionado = new Set(equipments);

  const ejercicios = SAMPLE_EXERCISES.filter((ejercicio) => {
    if (type && ejercicio.type !== type) return false;
    if (muscle && ejercicio.muscle !== muscle) return false;
    if (difficulty && ejercicio.difficulty !== difficulty) return false;

    if (equipoSeleccionado.size === 0) return true;

    const sinEquipo = equipoSeleccionado.has("none") && ejercicio.equipments.length === 0;
    const coincideEquipo = ejercicio.equipments.some((equipo) => equipoSeleccionado.has(equipo));
    return sinEquipo || coincideEquipo;
  });

  return Promise.resolve(ejercicios.map((ejercicio) => ({ ...ejercicio })));
}
