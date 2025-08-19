import mongoose from "mongoose";

// El servidor se tiene que conectar a Mongo Atlas, que está en la nube, por lo que puede fallar. Por eso debería usar un try catch

try{
    // Conectate a la DB y luego (then), 
    mongoose.connect(process.env.MONGODB).then(()=>{
        console.info("DB conectada");
    })
} catch(error){
    console.error(error)
}  

export default mongoose