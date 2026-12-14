import app from "./app.js";
import config from "./config/env.config.js";
import { connectDB } from "./config/db.config.js";

const startServer = async () => {
    try {
        await connectDB();
        
        app.listen(config.PORT, () =>{
        console.log(`Proyecto corriendo en el puerto ${config.PORT}`)
})
    } catch (error) {
        console.error("Error al conectar a la base de datos", error.message);
        process.exit(1);
    }
}
startServer();
