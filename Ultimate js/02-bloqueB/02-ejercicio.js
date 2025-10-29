//Contar apariciones de una vocal en cada título
//Dado un arreglo de títulos y una vocal específica, contar cuántas veces aparece esa vocal en cada título.
//Entrada:
//["Programación avanzada", "Desarrollo web", "Análisis de datos"]
//vocal = 'a'
//Salida:
//"Programación avanzada" → 5 veces la 'a'  
//"Desarrollo web" → 1 vez la 'a'  
//"Análisis de datos" → 4 veces la 'a'
function contarApariccion () {
    let titulos = ["Programación avanzada", "Desarrollo web", "Análisis de datos"];
    let letraencontrada = 'a'
    let contador = 0
    for(let i = 0; i < titulos[0].length; i++){
        if(titulos[0][i] === letraencontrada){
            contador++
        }
    }
    console.log(' Programacion avanzada →', contador,'veces la a')
    contador=0
    for(let i = 0; i < titulos[1].length; i++){
        if(titulos[1][i] === letraencontrada){
            contador++
        }
    }
    console.log(' Desarrollo web →', contador,'veces la a')
    contador=0
    for(let i = 0; i < titulos[2].length; i++){
        if(titulos[2][i] === letraencontrada){
            contador++
        }
    }
    console.log(' Analisis de datos →', contador,'veces la a')
    contador=0
}
contarApariccion()