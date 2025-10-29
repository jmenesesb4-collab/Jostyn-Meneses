/*Invertir los nombres de varios productos
Dado un arreglo con nombres de productos, mostrar cada uno invertido.
Entrada:
["Laptop", "Celular", "Tablet"]
Salida:
"Laptop" → "potpaL"  
"Celular" → "raluleC"  
"Tablet" → "telbaT"
*/
function nombresInvertidos (){
    let productos = ["Laptop", "Celular", "Tablet"];
    let invertir = ''
    for(let i = productos[0].length - 1  ; i >= 0 ; i--){
        invertir += productos[0][i]
    }
    console.log(invertir)
    invertir= ''
     for(let i = productos[1].length - 1  ; i >= 0 ; i--){
        invertir += productos[1][i]
    }
    console.log(invertir)
    invertir=''
     for(let i = productos[2].length - 1  ; i >= 0 ; i--){
        invertir += productos[2][i]
    }
    console.log(invertir)
    
}
nombresInvertidos()