import Producto from "../models/producto.js";

export const prueba = (req , res) => {
    res.status(200);
    res.send("Este es un mensaje desde nuestro controlador de productos")
}

// El request (req) representa el objeto que contiene la solicitud que me llega como backend 
export const crearProducto = async (req, res) => {
    try{
        // console.log(req)
        console.log(req.body)
        // 2- Cargar el producto en la DB
        const productoNuevo = new Producto(req.body);
        await productoNuevo.save();
        // 3- Enviar el mensaje de respuesta
        res.status(201).json({mensaje: "El producto fue creado correctamente"});
    }catch(error){
        console.error(error);
        // Error interno del sistema. Ya hice todas las validaciones, pero no pude crear el producto.
        res.status(500).json({mensaje: "Error al crear el producto"});       
    }
}