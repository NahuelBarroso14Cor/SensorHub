//LOGICA DE NEGOCIO
import Device from "../models/device.model.js";

class DeviceService {
    async getDevices(){
        try{
            const devices = await Device.find();
            return devices;
        } catch (error) {
            throw new Error(`Error al encontrar dispositivos: ${error.message}`)
        }
    }

    async getDeviceById(id){
        const device = await Device.findById(id);

        if (!device){
            throw new Error(`Dispositivo con ID: ${id} no encontrado`);
        }
        
        return device;
    }

    async createDevice(deviceData){
        try{
            const device = new Device(deviceData);
            await device.save();
            return device;
        } catch (error) {
            throw new Error(`Error al crear dispositivo: ${error.message}`);
        }
    }

    async updateDevice(id, deviceData){
        const device = await Device.findByIdAndUpdate(id, deviceData, { new: true, runValidators: true });
        if (!device) {
            throw new Error(`Dispositivo con ID: ${id} no encontrado`);
        }
        return device;

    }


    async deleteDevice(id){
        const device = await Device.findByIdAndDelete(id);
        if (!device) {
            throw new Error(`Dispositivo con ID: ${id} no encontrado`);
        }
        return device;
    }
}
export default new DeviceService();