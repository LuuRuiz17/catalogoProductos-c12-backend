import { Router } from "express";
import { prueba, crearProducto, obtenerProductos, obtenerProductoPorID, borrarProducto, editarProducto } from "../controllers/productos.controller.js";

const router = Router();

router.route("/prueba").get(prueba)
// Para generar/crear algo se usa la solicitud POST
router.route("/").post(crearProducto).get(obtenerProductos)
router.route("/:id").get(obtenerProductoPorID).delete(borrarProducto).put(editarProducto)

export default router