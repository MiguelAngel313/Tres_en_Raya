const tablero = document.getElementById('tablero');
let texto = document.querySelector('h1');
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

let jugadas = 0;

turno.setAttribute('src', ficha);

//Crear las casillas para el tablero
for (let i = 0; i < 9; i++){
    let div = document.createElement('div');
    div.setAttribute('id', 'casilla');
    div.dataset.position = i;
    tablero.appendChild(div);
    console.log('Div position: ' + div.dataset.position);
}

    //Colocar la ficha en las casillas correspondientes.
    tablero.addEventListener('click', (e) => {
        let casilla = null;
        
        if(e.target instanceof HTMLElement && e.target.tagName === 'DIV'){
            casilla = e.target;
            colocarFicha(e.target);
        }
    });
    


function colocarFicha(elemento){
    let posicion = elemento.dataset.position
    
    if (ficha == "../IMG/x.svg" && casillas[posicion] == "" && !hayTresEnRaya(casillas)){
        jugadas++;
        casillas[posicion] = "X";
        if(hayTresEnRaya(casillas)){
            texto.innerHTML = `Ganador! &nbsp; <img id="turno" src="${ficha}"></img>`;
        }else if(jugadas==9){
            texto.innerHTML = "Empate!";
        }
        mostrarFichaEnPantalla(elemento);
        ficha = cambiarTurno(ficha);
    }
    else if(ficha == "../IMG/circle.svg" && casillas[posicion] == "" && !hayTresEnRaya(casillas)){
        jugadas++;
        casillas[posicion] = "O";
        if(hayTresEnRaya(casillas)){
            texto.innerHTML = `Ganador! &nbsp; <img id="turno" src="${ficha}"></img>`;
        }else if(jugadas==9){
            texto.innerHTML = "Empate!";
        }
        mostrarFichaEnPantalla(elemento);
        ficha = cambiarTurno(ficha);
    }
    console.log('Jugadas: ', jugadas);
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
