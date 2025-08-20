import Producto from "../models/producto.js";

export const prueba = (req, res) => {
    res.status(200);
    res.send("Este es un mensaje desde nuestro controlador de productos")
}

// El request (req) representa el objeto que contiene la solicitud que me llega como backend 
export const crearProducto = async (req, res) => {
    try {
        // console.log(req)
        console.log(req.body)
        // 2- Cargar el producto en la DB
        const productoNuevo = new Producto(req.body);
        await productoNuevo.save();
        // 3- Enviar el mensaje de respuesta
        res.status(201).json({ mensaje: "El producto fue creado correctamente" });
    } catch (error) {
        console.error(error);
        // Error interno del sistema. Ya hice todas las validaciones, pero no pude crear el producto.
        res.status(500).json({ mensaje: "Error al crear el producto" });
    }
}

export const obtenerProductos = async (req, res) => {
    try {
        // 1- Buscar los productos en la DB
        const listaProductos = await Producto.find();
        // 2- Responder con el status adecuado (200) y devolver los productos
        res.status(201).json(listaProductos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al obtener los productos" });
    }
}

export const obtenerProductoPorID = async (req, res) => {
    try {
        // 1- Buscar el producto por el campo del id
        // console.log(req.params); Devuelve la ruta completa del request que le puse en Postman, que sería lo que me llega desde el frontend
        // console.log(req.params.id);
        const productoBuscado = await Producto.findById(req.params.id);
        // 2- Chequear que encontré el producto, si no existe enviar mensaje de rror
        if (!productoBuscado) {
            res.status(404).json({ mensaje: "Producto no encontrado" });
        }
        // 3- Enviar el producto en la respuesta
        res.status(200).json(productoBuscado);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al obtener el producto por ID" });
    }
}

export const borrarProducto = async (req, res) => {
    try{
        // 1- Pedir a mongoose eliminar un producto por ID
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id);
        // 2- Verificar que pude encontrar el producto a eliminar
        if(!productoEliminado){
            res.status(404).json({mensaje: "Producto no encontrado"});
        }
        // 3- Informar que se eliminó el producto
        res.status(200).json({mensaje: "Producto eliminado correctamente"});
    }catch(error){
        console.error(error);
        res.status(500).json({mensaje: "No se pudo eliminar el producto por ID"})
    }
}

export const editarProducto = async (req, res) => {
    try{
        // 1- Buscar el producto por ID y modificarlo
        const productoEditado = await Producto.findByIdAndUpdate(req.params.id, req.body);
        // 2- Verificar que pude encontrar el producto a editar
        if(!productoEditado){
            res.status(404).json({mensaje: "Producto no encontrado"});
        }
        // 3- Informar que se editóel producto
        res.status(200).json({mensaje: "Producto editado correctamente"});
    }catch(error){
        console.error(error);
        res.status(500).json({mensaje: "No se pudo editar el producto por ID"})
    }
}