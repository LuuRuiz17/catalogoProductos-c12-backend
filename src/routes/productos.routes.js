import { Router } from "express";
import { prueba, crearProducto } from "../controllers/productos.controller.js";

const router = Router();

router.route("/prueba").get(prueba)
// Para generar/crear algo se usa la solicitud POST
router.route("/").post(crearProducto)

export default router