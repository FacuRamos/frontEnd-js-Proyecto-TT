import { productos } from "./productos.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js"
import { actualizarContador } from "./ui.js";

//DomContentLoaded se usa para que estemos seguro que se hizo toda la estructura HTML, antes de leer mi codigo JS

document.addEventListener("DOMContentLoaded", () =>{
    const contenedor = document.getElementById("contenedorTarjetas")


    const carrito = obtenerCarrito()
    actualizarContador(carrito)

    fetch('https://dummyjson.com/products/category/smartphones')
    .then(res => res.json())
    .then(data => {
        data.products.forEach(producto =>{
        const tarjeta = document.createElement("article")
        tarjeta.classList.add("tarjetaProducto")

        const img = document.createElement("img")
        img.src = producto.images[0]
        img.alt = producto.description

        const titulo = document.createElement("h3")
        titulo.textContent = producto.title

        const p = document.createElement("p")
        p.textContent = `$${producto.price}`

        const boton = document.createElement("button")
        boton.classList.add("btn")
        boton.textContent = "Agregar al carrito"

        boton.addEventListener("click", ()=>{
            agregarAlCarrito(producto)
        })


        tarjeta.appendChild(img) 
        tarjeta.appendChild(titulo) 
        tarjeta.appendChild(p) 
        tarjeta.appendChild(boton) 
        
        contenedor.appendChild(tarjeta)
    });

    // productos.forEach((producto)=>{
    //     const tarjeta = document.createElement("article")
    //     tarjeta.classList.add("tarjetaProducto")

    //     const img = document.createElement("img")
    //     img.src = `./${producto.img}`
    //     img.alt = producto.nombre

    //     const titulo = document.createElement("h3")
    //     titulo.textContent = producto.nombre

    //     const p = document.createElement("p")
    //     p.textContent = `$${producto.precio}`

    //     const boton = document.createElement("button")
    //     boton.classList.add("btn")
    //     boton.textContent = "Agregar al carrito"

    //     boton.addEventListener("click", ()=>{
    //         agregarAlCarrito(producto)
    //     })

    // tarjeta.appendChild(img) 
    // tarjeta.appendChild(titulo) 
    // tarjeta.appendChild(p) 
    // tarjeta.appendChild(boton) 

    // contenedor.appendChild(tarjeta)
    })

    
}
)