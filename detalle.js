const params = new URLSearchParams(window.location.search);
const cafeId = params.get("cafe");

const container = document.getElementById("detalleContainer");

const cafe = cafes.find(c => c.id === cafeId);

if (cafe) {
  container.innerHTML = `
    <h1>${cafe.nombre}</h1>
    <p>${cafe.detalle}</p>
  `;
} else {
  container.innerHTML = "<h1>Café no encontrado</h1>";
}