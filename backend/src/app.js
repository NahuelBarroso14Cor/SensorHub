import express from "express";
import cors from "cors";
import deviceRouter from "./routes/device.router.js";
import measurementRouter from "./routes/measurement.router.js";


const app = express();

app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json());
app.use('/api/devices', deviceRouter);
app.use('/api/measurements', measurementRouter);

export default app;