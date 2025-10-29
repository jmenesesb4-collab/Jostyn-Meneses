/*Promedio de números pares e impares
Descripción:
Ingresar n números y calcular el promedio de los números pares y de los números impares por separado.
Entrada / Proceso:
Ingresar n.
Leer cada número dentro de un ciclo for.
Acumular por separado los pares (n % 2 == 0) y los impares (n % 2 != 0).
Calcular los promedios respectivos.
Salida esperada:
Ingrese cantidad de números: 6  
Valores: 2, 5, 8, 9, 4, 7  
Promedio de pares: 4.67  
Promedio de impares: 7.00
*/
function  promedioParimpar(){
    let n = parseInt(prompt('ingresar cantidad de numeros'))
    let numpar= 0
    let contadorpar = 0
    let numimpar = 0
    let contadorimpar = 0
    let par = ''
    let impar = ''
    for(let i = 0 ; i < n; i++){
        let numero = parseFloat(prompt('ingrerse el numero'))
        if(numero % 2 == 0){
            numpar += numero
            contadorpar++
            par += numero + ','
        }else{
            numimpar += numero
            contadorimpar++
            impar += numero + ','
        }
    }
    if(contadorpar > 0){
        let promediopar = numpar / contadorpar
        console.log('numeros pares ingresados:', par)
        console.log('el promedio de los numeros pares es:', promediopar)
    }else{
        console.log('no hay numeros pares')
    }
    if(contadorimpar > 0){
        let promedioimpar = numimpar / contadorimpar
        console.log('numeros impares ingresados:', impar)
        console.log('el promedio de los numeros impares es:', promedioimpar)
    }else{
        console.log('no hay numeros impares')
    }
}
promedioParimpar()