import DeviceService from "../services/device.service.js";

class DeviceController{
    async getDevices(req, res, next){
        try {
            const devices = await DeviceService.getDevices();
            res.status(200).json(devices);
        } catch (error) {
            res.status(500).json({ error: error.message });
            next(error);
        }
    }

    async getDeviceById(req, res, next){
        try {
            const device = await DeviceService.getDeviceById(req.params.id);
            res.status(200).json(device);
        } catch (error) {
            res.status(500).json({ error: error.message });
            next(error);
        }

    }

    async createDevice(req, res, next){
        try {
            const device = await DeviceService.createDevice(req.body);
            res.status(201).json(device);
        } catch (error) {
            res.status(500).json({ error: error.message });
            next(error);
        }
    }

    async updateDevice(req, res, next){
        try {
            const device = await DeviceService.updateDevice(req.params.id, req.body);
            res.status(200).json(device);
        } catch (error) {
            res.status(500).json({ error: error.message });
            next(error);
        }
    }

    async deleteDevice(req, res, next){
        try {
            const device = await DeviceService.deleteDevice(req.params.id);
            res.status(200).json(device);
        } catch (error) {
            res.status(500).json({ error: error.message });
            next(error);
        }
    }
}

export default new DeviceController();

