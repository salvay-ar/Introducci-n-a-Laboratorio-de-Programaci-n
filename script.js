const container = document.getElementById("cardContainer");
const searchInput = document.getElementById("searchInput");


const Intensidad = document.getElementById("intensidad");
const Dulzura = document.getElementById("dulzura");
const Leche = document.getElementById("leche");


function renderCafes(lista) {
  container.innerHTML = "";

  lista.forEach(cafe => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h2>${cafe.nombre}</h2>
      <p>${cafe.descripcion}</p>
    `;

    card.addEventListener("click", () => {
      window.location.href = `detalle.html?cafe=${cafe.id}`;
    });

    container.appendChild(card);
  });
}

function aplicarFiltros(){

  const texto = searchInput.value.toLowerCase();

  const intensidad = parseInt(Intensidad.value);
  const dulzura = parseInt(Dulzura.value);
  const leche = parseInt(Leche.value);

  const filtrados = cafes.filter(cafe => {

    const coincideNombre = cafe.nombre.toLowerCase().startsWith(texto);

    const coincideIntensidad = cafe.intensidad <= intensidad;
    const coincideDulzura = cafe.dulzura <= dulzura;
    const coincideLeche = cafe.leche <= leche;

    return coincideNombre && coincideIntensidad && coincideDulzura && coincideLeche;
  

  });
  
  renderCafes(filtrados);

}
searchInput.addEventListener("keyup", aplicarFiltros);

Intensidad.addEventListener("input", aplicarFiltros);
Dulzura.addEventListener("input", aplicarFiltros);
Leche.addEventListener("input", aplicarFiltros);


aplicarFiltros();