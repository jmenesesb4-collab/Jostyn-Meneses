/* Promedio de calificaciones mayores a 70
Descripción:
Dadas n calificaciones de estudiantes, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
Entrada / Proceso:
Ingresar la cantidad de calificaciones n.
Leer n notas dentro de un ciclo for.
Acumular y contar solo las notas ≥ 70.
Calcular el promedio correspondiente.
Salida esperada:
Ingrese número de calificaciones: 5  
Notas: 65, 80, 90, 50, 75  
Promedio de notas ≥ 70: 81.67
*/
function proMedio() {
    let n = parseInt(prompt('ingrese la cantidad de notas'));
    let suma = 0
    let contador = 0
    for(let i = 1; i <= n ; i++){
        let nota = parseFloat(prompt('ingrese la nota'))
        if(nota >= 70){
            suma += nota
            contador++
        }
    } 
    if(contador > 0){
        let promedio = suma/contador
        console.log('promedio de las notas >= 70 :', promedio.toFixed(2))
    }else{
        console.log('no hay notas >= 70')
    }
}
proMedio()
