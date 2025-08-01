export type Permutation<T, U=T> 
    = [T] extends [never]
        ? []
        : T extends any
            ? [T, ...Permutation<Exclude<U, T>>]
            : never

// type example = Permutation<"A" | "B" | "C">
// type example2 = Permutation<"A">

//permutation js
// function permutacionesRecursivas(arr) {
//   const resultado = [];

//   function generarPermutaciones(arrActual, elementosRestantes) {
//     if (elementosRestantes.length === 0) {
//       resultado.push([...arrActual]); // Agrega una copia para evitar referencias
//       return;
//     }

//     for (let i = 0; i < elementosRestantes.length; i++) {
//       const siguienteElemento = elementosRestantes[i];
//       const nuevosElementosRestantes = [...elementosRestantes.slice(0, i), ...elementosRestantes.slice(i + 1)];
//       generarPermutaciones([...arrActual, siguienteElemento], nuevosElementosRestantes);
//     }
//   }

//   generarPermutaciones([], arr);
//   return resultado;