const tablero = document.getElementById('tablero');
let turno = document.getElementById('turno');
let casillas = [
    "", "", "",
    "", "", "",
    "", "", "",
];
let reiniciar = document.getElementById('boton');
let ficha = "../IMG/x.svg"

turno.setAttribute('src', ficha);


for (let i = 0; i < 9; i++){
    let div = document.createElement('div');
    div.setAttribute('id', 'casilla');
    div.dataset.position = i;
    tablero.appendChild(div);
    console.log('Div position: ' + div.dataset.position);
}

tablero.addEventListener('click', (e) => {
    let casilla = null;

    if(e.target instanceof HTMLElement && e.target.tagName === 'DIV'){
        casilla = e.target;
        console.log('Casilla clicada: ', casilla.dataset.position, 'Ficha: ', ficha);
        colocarFicha(e.target);
        ficha = cambiarTurno(ficha);
    }
    
});

function colocarFicha(elemento){
    let posicion = elemento.dataset.position
    
    if (ficha == "../IMG/x.svg" && casillas[posicion] == ""){
        casillas[posicion] = "X";
    }
    else if(ficha == "../IMG/circle.svg" && casillas[posicion] == ""){
        casillas[posicion] = "O";
    }

    console.log(casillas);
}


function cambiarTurno(ficha){
    if (ficha == '../IMG/x.svg'){
        ficha = '../IMG/circle.svg';
    }
    else{
        ficha = '../IMG/x.svg'
    }
    turno.setAttribute('src', ficha);
    return ficha;
}

reiniciar.addEventListener('click', () => {
    location.reload();
});