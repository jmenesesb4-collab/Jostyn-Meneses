/*Contar números negativos en una lista
Descripción:
Dada una lista de números, contar cuántos son negativos.
Entrada:
numeros = [3, -5, 0, 7, -1, -8]
Proceso:
Usar un ciclo for para recorrer la lista.
Contar los valores menores a 0.
Salida esperada:
Cantidad de números negativos: 3
*/
function numerosNegativos(){
    let n = parseInt(prompt('ingresasr cantidad de numeros'))
    let num = []
    let contador = 0
    for(let i = 0; i < n; i++){
        let numeros = parseInt(prompt('ingresar numeros'))
        if(numeros<0){
        num.push(numeros)+ ','
        contador++
        }
    }
    if(contador>0){
    console.log('cantidad de numeros ingresados:', num.join(','))
    console.log(' numeros negativos:', contador)
}else{
    console.log('no hay numeros negativos')
}
}
numerosNegativos()