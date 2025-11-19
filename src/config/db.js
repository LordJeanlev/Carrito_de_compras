import mongoose from "mongoose";
const connectDB = async() => {
try{
        await mongoose.connect(process.env.MONGO_URL,{
 userNewUrlParser:true,
 useUnifiedTopology:true,
})
console.log("Base de datos MongolDB Conectado")
 
}catch(error){
    console.error("Error al Conectar a la Base de Datos")
}



};
export default connectDB;