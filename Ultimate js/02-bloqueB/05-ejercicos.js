/*Obtener iniciales de varios cargos profesionales
Dado un arreglo con nombres de cargos profesionales, obtener las iniciales de cada uno.
Entrada:
["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]
Salida:
"Director General Académico" → D.G.A.  
"Jefe de Laboratorio" → J.D.L.  
"Asistente Administrativo" → A.A.
*/
function inIciales(){
    let cargospro = ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]
    for(let i = 0; i < cargospro.length; i++ ){
        let cargo = cargospro[i]
        let iniciales= ''
        for(let z = 0; z < cargo.length; z++){
            if( z === 0 || cargo[z - 1] === ' '){
                iniciales += cargo[z] + '.'
            }
        
        }
    
    console.log(iniciales)
    
}
}
inIciales()