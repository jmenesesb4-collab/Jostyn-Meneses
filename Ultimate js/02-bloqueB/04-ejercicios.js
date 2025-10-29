 /*-Comparar longitudes de nombres de ciudades
Dado un arreglo con nombres de ciudades, identificar cuál tiene más letras.
Entrada:
["Milagro", "Guayaquil", "Quito", "Cuenca"]
Salida:
"La ciudad con más letras es 'Guayaquil' (9 letras)."
*/
function longituDes(){
    let ciudades = ["Milagro", "Guayaquil", "Quito", "Cuenca"]
    let ciudadesgrand = ciudades[0]
    for( let i = 1; i < ciudades.length ; i++){
        if(ciudades[i].length > ciudadesgrand.length){
            ciudadesgrand = ciudades[i]
        } 
    }
    console.log('la ciudad con mas letras es', ciudadesgrand, '(9 letras)')
}
longituDes()