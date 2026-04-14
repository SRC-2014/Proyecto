const contenedor = document.getElementById("contenedor-servicios");
const input = document.getElementById("busqueda");
const filtro = document.getElementById("filtroCategoria");

let servicios = [];

fetch("data/servicios.json")
.then(res => res.json())
.then(data => {
  servicios = data;
  mostrar(servicios); // SIEMPRE muestra los 3
});

function mostrar(lista){
  contenedor.innerHTML = "";

  lista.forEach(s => {
    contenedor.innerHTML += `
    <div class="card">
      <div class="fav" onclick="guardar(${s.id})">❤️</div>
      <img src="${s.imagen}" onerror="this.src='img/web.jpg'">
      <div class="card-body">
        <h3>${s.nombre}</h3>
        <p>${s.descripcion}</p>
      </div>
    </div>`;
  });
}

/* FILTRO */
if(input && filtro){
  input.addEventListener("input", filtrar);
  filtro.addEventListener("change", filtrar);
}

function filtrar(){
  let texto = input.value.toLowerCase();
  let categoria = filtro.value;

  let filtrados = servicios.filter(s =>
    s.nombre.toLowerCase().includes(texto) &&
    (categoria === "" || s.categoria === categoria)
  );

  mostrar(filtrados);
}

/* FAVORITOS */
function guardar(id){
  let fav = JSON.parse(localStorage.getItem("favoritos")) || [];

  if(!fav.includes(id)){
    fav.push(id);
    localStorage.setItem("favoritos", JSON.stringify(fav));
  }

  window.location = "favoritos.html";
}