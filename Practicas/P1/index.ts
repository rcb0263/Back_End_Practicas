const sumaRecursiva = (arr: number[]): number => {
    if(arr.length <= 0){
        return 0;
    }
    let valor = arr.at(-1);
    if(!valor){
        valor=0;
    }
    arr.pop()
    valor = valor + sumaRecursiva(arr)
    return valor;
}
 
// Ejemplo de uso:
const numeros = [1, 2, 3, 4, 5, 6];
const resultadoSuma = sumaRecursiva(numeros);
console.log(`La suma recursiva es: ${resultadoSuma}`); // Debería imprimir 15