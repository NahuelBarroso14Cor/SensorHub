import mongoose from 'mongoose';

const measurementSchema = new mongoose.Schema({
    deviceId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Device',
        required: true
    },
    temperature:{
        type: Number,
        required: true,
        min : 0,
        max : 100,
        trim: true
    },
    humidity:{
        type: Number,
        required: true,
        min: 0,
        max: 100,
        trim: true
    },
    pressure:{
        type: Number,
        required: true,
        min: 0,
        trim: true
    },
    luminosity:{
        type: Number,
        required: true,
        min: 0,
        trim: true
    },
    timestamp:{
        type: Date,
        required: true,
        default: Date.now
    }
})

export default mongoose.model('Measurement', measurementSchema);

