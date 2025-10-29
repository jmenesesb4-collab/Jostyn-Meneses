//Comparar nombres de ciudades por longitud
//Entrada: "Milagro" y "Guayaquil"
//Salida: "La palabra 'Guayaquil' tiene más letras."
function compararNom () {
    let ciudad1 = 'Milagro';
    let ciudad2 = 'Guayaquil';
    if(ciudad1.length > ciudad2.length){
        console.log('la palabra', ciudad1, 'tiene mas letras')
    }else if(ciudad2.length > ciudad1.length) {
        console.log('la palabra', ciudad2, 'tiene mas letras')
    }else{
        console.log('ambos son iguales')
    }
}
compararNom()