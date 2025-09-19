const validacion = /^[0-9]+[+-/*]{1}[0-9]+$/;
let btn1 = document.getElementById("btn_generar");
let arbol = document.getElementById("contenido_arbol");
const estilos = {
    color: '#ffffffff',
    outline: false,
    endPlugOutline: false,
    endPlugSize: 1,
    startPlug: 'behind',
    endPlug: 'behind'
};

const nodo = (valor,id) => {
    return "<div class='col-2 align-self-end'><span id="+id+" class='btn btn-success rounded-circle'>"+valor+"</span></div>"    
}
const nodo2 = (valor,id) => {
    return "<div class='col-2'><span id="+id+" class='btn btn-primary rounded-circle'>"+valor+"</span></div>"    
}

btn1.addEventListener("click", () => {
    let expresion = document.getElementById("expresion").value;
    if(validacion.test(expresion)){
        let hojas = expresion.split(/[+-/*]/);
        let operador = expresion.split(/[0-9]+/);
        operador = operador[1];
        arbol.innerHTML = nodo(hojas[0],"a");
        arbol.innerHTML += nodo2(operador,"o");
        arbol.innerHTML += nodo(hojas[1],"b");
        new LeaderLine(
            document.getElementById('o'),
            document.getElementById('a'),
            estilos
        );
        new LeaderLine(
            document.getElementById('o'),
            document.getElementById('b'),
            estilos
        );
    }else{
        alert("no cumple");
    }
})

