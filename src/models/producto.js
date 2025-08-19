import mongoose, { Schema } from "mongoose";

// Esta es la estructura de un "documento". El conjunto de documentos va a formar mi "colección"
const productoSchema = new Schema({
    nombreProducto: {
        type: String,
        required: true,
        minLength: 2,
        maxLength: 100,
        unique: true //para no poder dar de alta el mismo producto dos veces 
    },
    precio: {
        type: Number,
        required: true,
        min: 50,
        max: 1000000
    },
    categoria: {
        type: String,
        required: true,
        enum: ["Infusiones", "Batidos", "Dulce", "Salado"]
    },
    descripcion_breve: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 250
    },
    descripcion_amplia: {
        type: String,
        required: true,
        minLength: 10,
        maxLength: 500
    },
    imagen: {
        type: String,
        required: true,
        validate: {
            validator: (valor) => {
                const regExp = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?(\.(jpg|jpeg|png|webp))$/;
                return regExp.test(valor)
            }
        }
    }
}) 

const Producto = mongoose.model("producto", productoSchema);

export default Producto
