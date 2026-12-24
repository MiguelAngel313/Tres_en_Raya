const tablero = document.getElementById('tablero');
let turno = document.getElementById('turno');
let casillas = [
    "", "", "",
    "", "", "",
    "", "", "",
];
let reiniciar = document.getElementById('boton');
let ficha = "../IMG/x.svg"

const LINEAS = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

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
    }
    
});

function colocarFicha(elemento){
    let posicion = elemento.dataset.position
    
    if (ficha == "../IMG/x.svg" && casillas[posicion] == ""){
        casillas[posicion] = "X";
        mostrarFichaEnPantalla(elemento);
        ficha = cambiarTurno(ficha);
    }
    else if(ficha == "../IMG/circle.svg" && casillas[posicion] == ""){
        casillas[posicion] = "O";
        mostrarFichaEnPantalla(elemento);
        ficha = cambiarTurno(ficha);
    }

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

function mostrarFichaEnPantalla(elemento){
    elemento.innerHTML = ` <img src="${ficha}">`;
}

function hayTresEnRaya(tablero) {
  return LINEAS.some(([a, b, c]) =>
    tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]
  );
}

reiniciar.addEventListener('click', () => {
    location.reload();
});