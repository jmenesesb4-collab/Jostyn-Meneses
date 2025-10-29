//Contar caracteres de una frase publicitaria
//Entrada: "La tecnología avanza"
//Salida: "La frase tiene 19 caracteres."
function contarCaracteres (){
    let frase = 'la tecnologia avanza';
    let contador= 0;
    for(let i=0; i<frase.length; i++){
        if(frase[i] !== ' '){
            contador++;
        }
    }
    console.log('la frase tiene', contador, 'caracteres');
}
contarCaracteres()
