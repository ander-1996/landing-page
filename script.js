const boton = document.getElementById('botonColor');

boton.addEventListener('click', () => {
  const colores = ['#f4f4f4', '#ffcccb', '#c8e6c9', '#fff9c4', '#b3e5fc'];
  const colorActual = document.body.style.backgroundColor;
  let nuevoColor = colores[Math.floor(Math.random() * colores.length)];
  // Evitar que sea el mismo color
  while (nuevoColor === colorActual) {
    nuevoColor = colores[Math.floor(Math.random() * colores.length)];
  }
  document.body.style.backgroundColor = nuevoColor;
});