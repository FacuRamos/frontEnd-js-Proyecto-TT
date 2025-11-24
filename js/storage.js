const KEY= "carrito"

//Trabajo con el array de productos

export const guardarCarrito = (carrito) =>{
    localStorage.setItem(KEY,JSON.stringify(carrito))
}

export const obtenerCarrito = ()=>{
    return JSON.parse(localStorage.getItem(KEY)) || []
}


export const vaciarCarritoStorage = () =>{
    localStorage.removeItem(KEY)
}