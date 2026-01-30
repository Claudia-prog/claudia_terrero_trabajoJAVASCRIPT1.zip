//Array para almacenar los productos en el carrito
let carrito = []

//Elementos del DOM
const selectorProducto = document.getElementById("seleccion-producto")
const botonAniadirCarrito = document.getElementById("añadir-al-carrito")
const contenedorArticulosCarrito = document.getElementById("articulos-carrito")
const elementoTotalFinal= document.getElementById("total-final")

//Evento agregar productos al carrito
botonAniadirCarrito.addEventListener('click',() => {
    const opcionSeleccionada = selectorProducto.options[selectorProducto.selectedIndex]
    const valorSeleccionado =opcionSeleccionada.value

    if(!valorSeleccionado) {
        alert('Selecciona un poducto valido')
        return
    }

    const [nombreProducto, precioProducto] = valorSeleccionado.split(":")
    const precio = parseFloat(precioProducto)

    //Agregar el producto al carrito
    carrito.push({nombre: nombreProducto, precio})

    actualizarCarrito()
})

//Actualizar el carrito

function actualizarCarrito(){
    //Limpiar contenido previo
    contenedorArticulosCarrito.innerHTML = ''

    let totalCarrito = 0

    //Mostrar productos
    carrito.forEach((producto, index) => {
        totalCarrito += producto.precio

        const articuloCarrito = document.createElement('div')
        articuloCarrito.classList.add('articulo-carrito')
        articuloCarrito.innerHTML = `
        ${producto.nombre} - ${producto.precio.toFixed(2)}
        <button class='eliminar-articulo' data-index='${index}'>Eliminar</button>
        `

        contenedorArticulosCarrito.appendChild(articuloCarrito)

    })

    //Funcionalidad para eliminar productos
    document.querySelectorAll('.eliminar-articulo').forEach((boton) => {
        boton.addEventListener('click', (e) => {
            const index = e.target.dataset.index
            eliminarArticulo(index)
        })
    })


    actualizarTotalFinal()
}



//Eliminar productos del carrito
function eliminarArticulo(index){
    //Eliminar producto
    carrito.splice(index, 1)

    //Actualizar el carrito
    actualizarCarrito()

}


//Calcular y mostrar el precio final
function actualizarTotalFinal(){
    let total = carrito.reduce((suma, item) => suma + item.precio, 0)
    //Sumar el precio de los extras seleccionados
    const extrasSeleccionados = document.querySelectorAll(".checkbox-extra:checked")
    extrasSeleccionados.forEach((checkbox) => {
        const [, precioextra] = checkbox.value.split(':')
        total += parseFloat(precioextra)
    })

    //Aplicar descuento si esta seleccionado
    const radioDescuento = document.querySelector('input[name="descuento"]:checked')
    if (radioDescuento) {
        const valorDescuento = parseFloat(radioDescuento.value)
        total = total - (total * valorDescuento)
        
    }
   

    elementoTotalFinal.textContent = `Total final: ${total.toFixed(2)}€`
}

//Evento para actualizar el total cuando se seleccione/deseleccione los extras
const checkboxesExtras = document.querySelectorAll(".checkbox-extra")
checkboxesExtras.forEach((checkbox) => {
    checkbox.addEventListener('change', actualizarTotalFinal)


})

//Evento para actualizar el total cuando se cambie el descuento
const radiosDescuento = document.querySelectorAll('input[name="descuento"]')
radiosDescuento.forEach((radio) => {
    radio.addEventListener('change', actualizarTotalFinal)

})

 

//Validar formulario

const nombreInput = document.getElementById('nombre')
const apellidosInput = document.getElementById('apellidos')
const emailInput = document.getElementById('email')
const telefonoInput = document.getElementById('telefono')
const formulario = document.getElementById('myform')

function validarNombre() {
    const nombre = nombreInput.value
    const nombrePattern = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ]*$/
    if(nombre.length <= 15 && nombrePattern.test(nombre)) {
        nombreInput.classList.add('valido')
        nombreInput.classList.remove('invalido')
        document.getElementById('nombreError').textContent = ''
    } else {
        nombreInput.classList.add('invalido')
        nombreInput.classList.remove('valido')
        document.getElementById('nombreError').textContent = 'El nombre de usuario sólo puede contener letras y una longitud máxima de 15 caracteres.'
    }
}

function validarApellidos() {
    const apellidos = apellidosInput.value
    const apellidosPattern = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ]+([ '-][A-Za-zÁÉÍÓÚÜáéíóúüÑñ]+)*$/
    if(apellidos.length <= 40 && apellidosPattern.test(apellidos)) {
        apellidosInput.classList.add('valido')
        apellidosInput.classList.remove('invalido')
        document.getElementById('apellidosError').textContent = ''
    }else{
        apellidosInput.classList.add('invalido')
        apellidosInput.classList.remove('valido')
        document.getElementById('apellidosError').textContent = 'Sólo puede contener letras y una longitud máxima de 40 caracteres.'
    }
}

function validarEmail() {
    const email = emailInput.value
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(emailPattern.test(email)) {
        emailInput.classList.add('valido')
        emailInput.classList.remove('invalido')
        document.getElementById('emailError').textContent = ''
    }else {
        emailInput.classList.add('invalido')
        emailInput.classList.remove('valido')
        document.getElementById('emailError').textContent = 'Ingresa un correo electrónico valido.'
    }
}

function validarTelefono() {
    const telefono = telefonoInput.value
    const telefonoPattern = /^\d{9}$/
    if(telefonoPattern.test(telefono)) {
        telefonoInput.classList.add('valido')
        telefonoInput.classList.remove('invalido')
        document.getElementById('telefonoError').textContent = ''
    }else {
        telefonoInput.classList.add('invalido')
        telefonoInput.classList.remove('valido')
        document.getElementById('telefonoError').textContent = 'El número de teléfono debe de tener 9 digitos y contener sólo números.'
    }
}

function resetFormulario() {
    formulario.reset()
}


nombreInput.addEventListener('input', validarNombre) 
apellidosInput.addEventListener('input', validarApellidos)
emailInput.addEventListener('input', validarEmail)
telefonoInput.addEventListener('input', validarTelefono)

formulario.addEventListener('submit', function(event) {
    event.preventDefault()
    validarNombre()
    validarApellidos()
    validarEmail()
    validarTelefono()

     if (nombreInput.classList.contains('valido') && apellidosInput.classList.contains('valido') && emailInput.classList.contains('valido') && telefonoInput.classList.contains('valido')) {
        alert('Formulario enviado correctamente')
        resetFormulario()
    } else {
        alert('Por favor, corrija los errores en el formulario')
    }
    })



