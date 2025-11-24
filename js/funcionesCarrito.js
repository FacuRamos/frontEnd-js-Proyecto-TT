import {guardarCarrito,obtenerCarrito, vaciarCarritoStorage} from "./storage.js"
import {actualizarContador, mostrarMensaje} from "./ui.js"

//Trabajo con los productos de forma individual

export const agregarAlCarrito = (producto)=>{
    const carrito = obtenerCarrito()
    carrito.push(producto)

    guardarCarrito(carrito)

    actualizarContador(carrito)
    mostrarMensaje("Producto agregado al carrito")
}


export const elminarProducto = (indice) =>{
    const carrito = obtenerCarrito()
    //const carritoFiltrado = carrito.filter((productoCarrito) => productoCarrito != producto)

    carrito.splice(indice,1)    

    guardarCarrito(carrito)

    actualizarContador(carrito)
    mostrarMensaje("Producto eliminado del carrito")

}

export const vaciarCarrito = ()=>{
    vaciarCarritoStorage()
    actualizarContador([])
    mostrarMensaje("Carrito vaciado")
}