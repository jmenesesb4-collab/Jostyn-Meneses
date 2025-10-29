/*Promedio de calificaciones mayores a 70
Descripción:
Dada una lista de calificaciones, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
Entrada:
calificaciones = [65, 80, 90, 50, 75]
Proceso:
Recorrer la lista con un ciclo for.
Sumar y contar solo las calificaciones ≥ 70.
Calcular el promedio correspondiente.
Salida esperada:
Promedio de calificaciones ≥ 70: 81.67
*/
function promeDio(){
    let n = parseInt(prompt('ingreses la numero de calificaciones'))
    let calificaciones = []
    let suma = 0
    let contador = 0
    for(let i = 0; i < n; i++){
        let nota = parseFloat(prompt('ingresar calificacion'))
        if(nota >= 70){
            calificaciones.push(nota)
            suma += nota
            contador++
        }
    }
    if(contador > 0){
        let promedio = suma/contador
        console.log('notas >=70 =', calificaciones.join(','))
        console.log('el promedio de las notas >=70 es:', promedio.toFixed(2))
    }else{
        console.log('no hay numeros >=70')
    }
}
promeDio()