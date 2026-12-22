// 1. PONÉ TU NÚMERO DE WHATSAPP ACÁ (549 + código de área sin 0 + número sin 15)
const MI_WHATSAPP = "3624864500";

// 2. ACÁ CARGÁS TODO TU STOCK
// Para agregar más prendas, copiá un bloque desde { hasta }, pegalo abajo y cambiá los datos.
const productos = [
  {
    id: 1,
    nombre: "img/REMERA MARRON1.jpg.jpeg",
    categoria: "remeras",
    precio: 18500,
    talles: ["1", "2", "3", "4", "5", "6"],
    foto: "img/REMERA MARRON1.jpg.jpeg",
    video: "" // Si no tiene video, dejalo así vacío
  },
  {
    id: 2,
    nombre: "Jean Cargo Ancho",
    categoria: "pantalones",
    precio: 42000,
    talles: ["38", "40", "42", "44"],
    foto: "img/jean-cargo.jpg",
    video: "videos/jean-cargo.mp4" // Si ponés un video acá, se muestra el video reproducible
  },
  {
    id: 3,
    nombre: "REMERITA ROJA",
    categoria: "remeras",
    precio: 18500,
    talles: ["1", "2", "3", "4", "5", "6"],
    foto: "img/REMERA ROJAS1.jpg.jpeg",
    video: ""
  },{
    id: 4,
    nombre: "remera rayada",
    categoria: "remeras",
    precio: 21000,
    talles: ["1", "2", "3", "4", "5", "6"],
    foto: "img/remera rayada .jpeg",
    video: ""
  },
];

let carrito = [];

// Referencias a los elementos de index.html
const catalogo = document.getElementById("catalogo");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const panelCarrito = document.getElementById("panel-carrito");
const btnAbrirCarrito = document.getElementById("btn-abrir-carrito");
const btnCerrarCarrito = document.getElementById("btn-cerrar-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
const btnWhatsapp = document.getElementById("btn-whatsapp");

// Mostrar los productos en la página
function mostrarProductos(categoriaElegida) {
  catalogo.innerHTML = "";

  const filtrados =
    categoriaElegida === "todos"
      ? productos
      : productos.filter((p) => p.categoria === categoriaElegida);

  filtrados.forEach((producto) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "producto";

    // Si tiene video cargado muestra el video; si no, muestra la foto
    const media = producto.video
      ? `<video src="${producto.video}" controls playsinline></video>`
      : `<img src="${producto.foto}" alt="${producto.nombre}">`;

    const opcionesTalle = producto.talles
      .map((talle) => `<option value="${talle}">Talle ${talle}</option>`)
      .join("");

    tarjeta.innerHTML = `
      ${media}
      <div class="producto-info">
        <h3>${producto.nombre}</h3>
        <p class="precio">$${producto.precio.toLocaleString("es-AR")}</p>
        <select class="select-talle" id="talle-${producto.id}">
          ${opcionesTalle}
        </select>
        <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">
          Agregar al carrito
        </button>
      </div>
    `;

    catalogo.appendChild(tarjeta);
  });
}

// Agregar prenda al carrito
function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  const talleElegido = document.getElementById(`talle-${id}`).value;

  carrito.push({
    nombre: producto.nombre,
    precio: producto.precio,
    talle: talleElegido
  });

  actualizarCarrito();
  panelCarrito.classList.remove("oculto");
}

// Quitar prenda del carrito
function quitarDelCarrito(indice) {
  carrito.splice(indice, 1);
  actualizarCarrito();
}

// Actualizar la vista y el total del carrito
function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;

  if (carrito.length === 0) {
    listaCarrito.innerHTML = "<p>Tu carrito está vacío.</p>";
  } else {
    carrito.forEach((item, indice) => {
      total += item.precio;

      const fila = document.createElement("div");
      fila.className = "item-carrito";
      fila.innerHTML = `
        <div>
          <strong>${item.nombre}</strong><br>
          <small>Talle ${item.talle} · $${item.precio.toLocaleString("es-AR")}</small>
        </div>
        <button class="btn-quitar" onclick="quitarDelCarrito(${indice})">X</button>
      `;
      listaCarrito.appendChild(fila);
    });
  }

  contadorCarrito.textContent = carrito.length;
  totalCarrito.textContent = total.toLocaleString("es-AR");
}

// Botones para filtrar categorías
botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");
    mostrarProductos(boton.dataset.categoria);
  });
});

// Abrir y cerrar carrito
btnAbrirCarrito.addEventListener("click", () => {
  panelCarrito.classList.remove("oculto");
});

btnCerrarCarrito.addEventListener("click", () => {
  panelCarrito.classList.add("oculto");
});

// Enviar el pedido armado a tu WhatsApp
btnWhatsapp.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("Agregá al menos una prenda antes de enviar el pedido.");
    return;
  }

  let mensaje = "Hola! Quiero hacer este pedido:\n\n";
  let total = 0;

  carrito.forEach((item) => {
    mensaje += `- ${item.nombre} (Talle ${item.talle}) - $${item.precio.toLocaleString("es-AR")}\n`;
    total += item.precio;
  });

  mensaje += `\nTotal: $${total.toLocaleString("es-AR")}`;

  const url = `https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
});

// Al abrir la página, muestra todo el catálogo y el carrito vacío
mostrarProductos("todos");
actualizarCarrito();
