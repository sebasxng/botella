// elementos
const btnLuz = document.getElementById('btn-luz');
const cartaContainer = document.getElementById('cartaContainer');
const osoBtn = document.getElementById('osoBtn');
const carta = document.getElementById('carta');
const cerrarCarta = document.getElementById('cerrarCarta');
const mensaje = document.getElementById('mensajeOso'); // ⭐ lo obtenemos una sola vez

// mostrar el contenido y cambiar fondo a pastel al encender la luz
btnLuz.addEventListener('click', () => {
    document.body.classList.remove('dark');
    btnLuz.style.display = 'none';

    // ⭐ Cambiar el texto una vez se encienda la luz
    mensaje.innerHTML =
        'Me enviaron a entregarle esta carta a la niña más hermosa del mundo <span class="corazon">💗</span>';

    // ⭐ Cambiar el color del texto a rosadito pastel
    mensaje.style.color = "#ff85c2";

    setTimeout(() => cartaContainer.classList.add('visible'), 120);
});

// abrir carta
osoBtn.addEventListener('click', () => {
    carta.style.display = 'block';
});

// cerrar carta
cerrarCarta.addEventListener('click', () => {
    carta.style.display = 'none';
});

// cerrar si se hace click fuera
document.addEventListener('click', (e) => {
    if (carta.style.display === 'block') {
        if (!carta.contains(e.target) && !osoBtn.contains(e.target)) {
            carta.style.display = 'none';
        }
    }
});
