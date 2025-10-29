//1. Contar caracteres de varias frases publicitarias
//Dado un arreglo con frases publicitarias, contar cuántos caracteres tiene cada una.
//Entrada:
//["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]
//Salida:
//"La tecnología avanza" → 19 caracteres  
function contarCaracteres(){
    let frasespubli = ["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]
    let contador = 0;
    for(let i = 0; i < frasespubli[0].length; i++){
        if(frasespubli[0][i] !== ' '){
            contador++;
        }
    }
    console.log(frasespubli[0] + ' tiene ' + contador + ' caracteres')
    contador=0
    for(let i = 0; i < frasespubli[1].length; i++){
        if(frasespubli[1][i] !== ' '){
            contador++;
        }
    }
    console.log(frasespubli[1] + ' tiene ' + contador + ' caracteres')
    contador=0
    for(let i = 0; i < frasespubli[2].length; i++){
        if(frasespubli[2][i] !== ' '){
            contador++;
        }
    }
    console.log(frasespubli[2] + ' tiene ' + contador + ' caracteres')
    contador=0
}
contarCaracteres()