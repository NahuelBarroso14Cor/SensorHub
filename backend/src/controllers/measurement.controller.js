import MeasurementService from '../services/measurement.service.js';

class MeasurementController {
    async createMeasurement(req, res, next){
        try{
            const measurement = await MeasurementService.createMeasurement(req.body);
            res.status(201).json(measurement);
        } catch (error) {
            next(error);
        }
    }

    async getMeasurementsByDeviceId(req, res, next){
        try{
            const measurements = await MeasurementService.getMeasurementsByDeviceId(req.params.deviceId);
            res.status(200).json(measurements);
        } catch (error) {
            next(error);
        }
    }

}

export default new MeasurementController();