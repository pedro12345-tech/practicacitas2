let botonclick = document.getElementById('boton-cambiar-cita')
let cita = document.getElementById('cita')
let autor = document.getElementById('autor')
let imgautor = document.getElementById('img-autor')

// console.log(imgautor)

function generarOrdenAleatorio(minimo, maximo) {
    minimo = Math.ceil(minimo)
    maximo = Math.floor(maximo)
    return Math.floor(Math.random() * (maximo - minimo) + minimo)
}       

function cambiarCita() {
    cita.classList.add('fade-out');
    autor.classList.add('fade-out');
    imgautor.classList.add('fade-out');

    setTimeout(() => {
        let indiceAleatorio = generarOrdenAleatorio(0, citasHistoricas.length)
        let citaOriginal = citasHistoricas[indiceAleatorio]

        cita.textContent = `${citaOriginal.texto}`
        autor.textContent = `${citaOriginal.autor}`
        imgautor.src = citaOriginal.imagen
        
        setTimeout(() => {
            cita.classList.add('fade-in');
            autor.classList.add('fade-in');
            imgautor.classList.add('fade-in');
        }, 1000);
        
    }, 1000);
}

window.addEventListener('DOMContentLoaded', () =>{
    cambiarCita();

});
