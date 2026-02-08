const noBtn = document.getElementById('noBtn');

// Función para mover el botón
const moveButton = () => {
    // Ajustamos los límites para que no se salga de la pantalla en móviles
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;
    
    const x = Math.random() * maxWidth;
    const y = Math.random() * maxHeight;
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
};

// Funciona con el mouse (PC)
noBtn.addEventListener('mouseover', moveButton);

// Funciona al tocar la pantalla (Celular/Tablet)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Evita que se haga "click" real
    moveButton();
});

// Opcional: Si hacen click rápido antes de que se mueva
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveButton();
});