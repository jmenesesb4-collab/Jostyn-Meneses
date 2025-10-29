/*Promedio de edades: mayores vs menores de edad
Descripción:
Dada una lista con edades de personas, obtener el promedio de los mayores de edad (≥ 18) y de los menores de edad (< 18).
Entrada:
edades = [17, 20, 35, 15, 18]
Proceso:
Recorrer la lista con un ciclo for.
Separar acumuladores y contadores para mayores y menores.
Calcular los promedios correspondientes.
Salida esperada:
Promedio de mayores de edad: 24.33  
Promedio de menores de edad: 16.00
*/
function promedioDeedades(){
    let n = parseInt(prompt('ingresar la cantidad de edades'))
    let edad = []
    let edadmayor = 0
    let contadormayor = 0
    let edadmenor = 0
    let contadormenor = 0
    for(let i = 0; i < n; i++){
        let numedades = parseFloat(prompt('ingresar la edad'))
        edad.push(numedades)
        if(numedades >= 18){
            edadmayor += numedades
            contadormayor++
        }else{
            edadmenor += numedades
            contadormenor++
        }
    }
    console.log('las edades ingresadas:', edad)
    
    if(contadormayor > 0){
        let promediomayor = edadmayor/contadormayor
        console.log('el promedio de edades >= 18 :', promediomayor)
    }else{
        console.log('no hay edades >= 18')
    }
    if(contadormenor > 0){
        let promediomenor = edadmenor/contadormenor
        console.log('el promedio de edades < 18:', promediomenor)
    }else{
        console.log('no hay edades < 18')
    }
}
promedioDeedades()