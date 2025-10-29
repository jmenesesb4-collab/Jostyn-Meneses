/* Promedio de edades: mayores vs menores de edad
Descripción:
Dadas las edades de un grupo de personas, obtener el promedio de los mayores de edad (≥ 18 años) y de los menores de edad (< 18 años).
Entrada / Proceso:
Ingresar el número de personas n.
Leer las edades una por una con un ciclo.
Mantener contadores y acumuladores separados para mayores y menores.
Calcular los promedios respectivos.
Salida esperada:
Ingrese número de personas: 5  
Edades: 17, 20, 35, 15, 18  
Promedio de mayores de edad: 24.33  
Promedio de menores de edad: 16.00
*/
function  promedioDeedades(){
    let n = parseInt(prompt('ingrese el numero de personas'))
    let sumamayores = 0
    let contadormayores = 0
    let sumamenores = 0
    let contadormenores = 0
    for(let i = 0; i < n ; i++){
        let nedad = (parseFloat(prompt('ingrese las edades')))
        if(nedad >= 18){
            sumamayores += nedad
            contadormayores++
        }else{
            sumamenores += nedad
            contadormenores++
        }
    }
    if(contadormayores > 0){
        let pormedioma = sumamayores/contadormayores
        console.log('el promedio de mayores de edad es:', pormedioma)
    }else{
        console.log('no hay menores de edad')
    }
    if(contadormenores > 0){
        let pormediome = sumamenores/contadormenores
        console.log('el promedio de menores de edad es:', pormediome)
    }else{
        console.log('no hay mayores de edad')
    }
    
}
promedioDeedades()