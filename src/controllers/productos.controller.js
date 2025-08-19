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
        res.send("Desde crear producto")
    }catch(error){
        console.error(error)
    }
}