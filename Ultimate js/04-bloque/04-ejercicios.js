/*Mostrar tablas de multiplicar de varios números
Descripción:
Dada una lista de números, mostrar la tabla de multiplicar del 1 al 10 para cada uno.
Entrada:
numeros = [3, 5]
Proceso:
Ciclo externo: recorrer cada número.
Ciclo interno: multiplicar del 1 al 10.
Salida esperada:
Tabla del 3:
3, 6, 9, 12, 15, 18, 21, 24, 27, 30

Tabla del 5:
5, 10, 15, 20, 25, 30, 35, 40, 45, 50
*/
function tablaDemultiplicar(){
    let n = parseInt(prompt('ingrese la cantidad de numeros a multiplicar'))
    let numeros = []
    for(let i = 0; i < n; i++){ //este recopila en el arreglo
        let numM = parseFloat(prompt('numeros a multiplicar'))
        numeros.push(numM)
}
    for(let i = 0; i<numeros.length; i++){ // este cada numero en el arreglo
        let nume= numeros[i]
        console.log('--------------------')
        console.log('la tabla del', nume)
        for(let z = 1; z <= 10; z++){ // este ya ejecuta el proceso
            console.log(nume, 'x', z , '=', nume*z)
        }
    }
}
tablaDemultiplicar()