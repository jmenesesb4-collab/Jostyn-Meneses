/*Mostrar la tabla de multiplicar de un número
Descripción:
Dado un solo número, mostrar su tabla de multiplicar del 1 al 10.
Entrada / Proceso:
Ingresar el número.
Usar un ciclo for desde 1 hasta 10.
Mostrar el producto en cada iteración.
Salida esperada:
Ingrese un número: 4  
Tabla del 4:
4 × 1 = 4  
4 × 2 = 8  
4 × 3 = 12  
…  
4 × 10 = 40
*/
function tabladeMultiplicar () {
    let n = parseInt(prompt('ingrese el numero'))
    let numero = n
    let contador = 1
    for(let i = 1; i <= 10; i++){
        let resultado= numero * contador
        console.log('la tabla del', numero, 'x', contador, 'es', resultado)
        contador++
    }

}
tabladeMultiplicar()