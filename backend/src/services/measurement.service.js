import Measurement from '../models/measurement.model.js';
import DeviceService from './device.service.js';


class MeasurementService {
    async createMeasurement(data) {
        await DeviceService.getDeviceById(data.deviceId);

        const measurement = new Measurement(data);
        return measurement.save();
    }

    async getMeasurementsByDeviceId(deviceId) {
        await DeviceService.getDeviceById(deviceId);
        return Measurement.find({ deviceId })
            .sort({ timestamp: -1 });
    }


}

export default new MeasurementService();