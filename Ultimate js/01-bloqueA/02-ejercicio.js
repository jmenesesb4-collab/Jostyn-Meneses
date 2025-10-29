//Contar apariciones de una vocal en un título
//Entrada: "Programación avanzada"
//Salida: "La vocal 'a' aparece 5 veces."
function aparCion(){
let frase = 'Programacion avanzada';
let letraencontrada = 'a'
let contador = 0;
for(let i=0; i < frase.length; i++ ){
    if(frase[i] === letraencontrada){
        contador++
    }
}
console.log('la vocal a aparece', contador, 'veces')
}
aparCion()