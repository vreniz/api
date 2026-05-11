import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const conexion = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("conectado a la base de datos");
    } catch (error) {
        console.log("error al conectar a la base de datos", error);
    }
}



export default conexion;