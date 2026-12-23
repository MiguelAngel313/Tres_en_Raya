const tablero = document.getElementById('tablero');
let casillas = [
[null, null, null],
[null, null, null],
[null, null, null]
];
let ficha = "../IMG/circle.svg"

for (let i = 0; i < 9; i++){
    let div = document.createElement('div');
    div.setAttribute('id', 'casilla');
    div.dataset.position = i+1;
    tablero.appendChild(div);
    console.log('Div position: ' + div.dataset.position);
}

tablero.addEventListener('click', (e) => {
    let casilla = e.target
    console.log('Casilla clicada: ', casilla.dataset.position);
});
