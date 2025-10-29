//Obtener iniciales de un cargo profesional
//Entrada: "Director General Académico"
//Salida: "D.G.A."
function iniciAles() {
    let cargoprofresional = 'Director Genral Academico';
    let iniciales = ''
    for(let i = 0; i < cargoprofresional.length; i++){
        if(i===0 || cargoprofresional[i - 1] === ' ' ){
            iniciales += cargoprofresional[i] + '.'
        }
    }
    console.log(iniciales)
}
iniciAles()