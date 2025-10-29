//Invertir un nombre de producto
//Entrada: "Laptop"
//Salida: "potpaL"
function invertirP(){
    let palabra = 'Laptop';
    let invertido = '';
    for(let i = palabra.length-1; i >= 0; i--){
        invertido += palabra[i];
    }
    console.log(invertido)
}
invertirP()
