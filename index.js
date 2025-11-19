import express from "express";
import morgan from "morgan";
import connectDB from "./src/config/db.js";        
import ProductRoutes from "./src/routes/Product.routes.js";
import OrdersRoutes from "./src/routes/Order.routes.js";
//base de datos
connectDB();

const app = express();

//crear middlewares
app.use(express.json()); //permite procesar cuerpos de soliciudes
app.use(morgan("dev")); //muestra peticiones al servidor

//rutas
app.use("/api/products", productRoutes);
app.use("/api/orders", Order );


//configuarion del puerto
const PORT = process.env.PORT || 5000;

//rutas  de las ordenes
//app.use("/api/products" ,ProductRoutes);

// ponemos en escucha al servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});



