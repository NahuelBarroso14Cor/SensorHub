import mongoose from "mongoose";

//CONSTRUCTOR DE ESQUEMA DEL DISPOSITIVO
const deviceSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    location:{
        type: String,
        required: true,
        trim: true
    },
    active:{
        type: Boolean,
        default: true
    },
    createdAt:{
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("Device", deviceSchema);