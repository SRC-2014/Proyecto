const contenedor = document.getElementById("contenedor-favoritos");

let fav = JSON.parse(localStorage.getItem("favoritos")) || [];

fetch("data/servicios.json")
.then(res => res.json())
.then(data => {

  let lista = data.filter(s => fav.includes(s.id));

  /* SI NO HAY FAVORITOS → MUESTRA UNO POR DEFECTO */
  if(lista.length === 0){
    lista = [data[0]]; // muestra el primero SIEMPRE
  }

  lista.forEach(s => {
    contenedor.innerHTML += `
    <div class="card">
      <img src="${s.imagen}">
      <div class="card-body">
        <h3>${s.nombre}</h3>
        <p>${s.descripcion}</p>
      </div>
    </div>`;
  });

});