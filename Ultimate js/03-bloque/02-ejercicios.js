/*. Contar cuántos números negativos se ingresan
Descripción:
Ingresar n números y contar cuántos son negativos.
Entrada / Proceso:
Leer n.
Usar un ciclo for o while para pedir los números.
Contar los valores menores a 0.
Salida esperada:
Ingrese cuántos números desea ingresar: 6  
Valores: 3, -5, 0, 7, -1, -8  
*/
function contarNegativos(){
    let n = parseInt(prompt('ingresar la cantidad de numeros'))
    let negativos  = ''
    let acumulador = 0
    for(let i = 0; i < n ; i++){
        let numero = parseInt(prompt('ingresar el numero'))
        if(numero < 0){
            negativos+=numero + ','
            acumulador++
        }
    }
    console.log('valores', negativos)
}
contarNegativos()