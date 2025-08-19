import { Router } from "express";
import { prueba } from "../controllers/productos.controller.js";

const router = Router();

router.route("/prueba").get(prueba)

export default router