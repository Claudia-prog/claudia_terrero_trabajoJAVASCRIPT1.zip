const recomendaciones = document.getElementById("recomendaciones-container");

fetch('data/recomendaciones.json')
  .then(response => response.json())
  .then(data => {

    data.forEach(producto => {
        recomendaciones.innerHTML +=  `
        <div>
        <img src= "${producto.img}" alt="$(producto.alt}">
        <p>${producto.nombre}</p>
        <p>${producto.precio}</p>
        </div>
        `
    })
  })
  