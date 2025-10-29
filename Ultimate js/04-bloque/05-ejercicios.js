/*Promedio de números pares e impares
Descripción:
Dada una lista de números, calcular el promedio de los pares y de los impares.
Entrada:
numeros = [2, 5, 8, 9, 4, 7]
Proceso:
Recorrer el arreglo con un ciclo for.
Sumar y contar pares e impares por separado.
Calcular los promedios respectivos.
Salida esperada:
Promedio de pares: 4.67  
Promedio de impares: 7.00
*/
function promedioParimpar(){
    let n = parseInt(prompt('cantidad de numeros a ingresar'))
    let numeros=[]
    let numpar = 0
    let contadorpar = 0
    let numimpar = 0
    let contadorimpar = 0
    for(let i = 0; i < n; i++ ){
        let num = parseFloat(prompt('ingresar numeros'))
        numeros.push(num)
        if( num % 2 == 0){
            numpar +=num
            contadorpar++
        }else{
            numimpar += num
            contadorimpar++
        }
    }
    console.log('numeros ingresados', numeros)
    if(contadorpar > 0){
        let promediopar= numpar/contadorpar
        console.log('el promedio de pares es:', promediopar)
    }else{
        console.log('no hay numeros par')
    }
    if(contadorimpar > 0){
        let promdedioimpar= numimpar/contadorimpar
        console.log('el promedio de impares es:',  promdedioimpar)
    }else{
        console.log('no hay numeros impares')
    }
}
promedioParimpar()