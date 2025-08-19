import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
// Cargar la configuració de la DB 
import "../db/config.js"

// A este servidor lo tengo que importar/ejecutar en mi index.js
export default class Server {
    constructor() {
        // app es una instancia de express. Todo lo que tiene express  lo guardamos en la variables app, que va a pasar
        // a ser un objeto con propiedades y métodos.
        this.app = express();
        // Cuando contrate un servidor de backend para poner en producción mi proyecto me vana dar el número de puerto 
        // que tengo que utilizar a través de una variable de entorno. process.env.PORT va a utilizar la variable de 
        // entorno que me dan en caso de que exista
        this.port = process.env.PORT || 3000;
        this.middlewares();
    }

    // Los middlewares son funciones creadas por mí o de terceros. Son funciones que tienen una lógica específica 
    // para el backend y generalmente se ejecutan antes de las rutas o, después de las rutas, pero antes de la 
    // lógica del controlador. Estas funciones, que van a hacer algo en la configuración de mi server, se llaman 
    // middlewares.    

    // Agregar métodos

    middlewares() {
        this.app.use(cors()); // Permite recibir conexiones remotas. Al invocarla, le voy a poder hacer solicitudes a mi servidos cuando esté en producción
        this.app.use(morgan('dev')); // Información extra en la terminal.
        this.app.use(express.json());
        const __filename = fileURLToPath(import.meta.url) // Esto me devuelve la ruta del lugar donde estoy parado. En este caso, "rutaDelProyecto/server/config.js"
        const __dirname = path.dirname(__filename); // Para obtener solo el config.js
        this.app.use(express.static(path.join(__dirname, "../public"))) // Une la ruta del dirname para que me lleve al index.html
        console.log(__filename);
        console.log(__dirname);
    }

    listen(){ // Para que se quede escuchando un puerto
        this.app.listen(this.port, ()=> {
            console.info(`Server iniciado: http://localhost:${this.port}`);
        })
    } 
}
