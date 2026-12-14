import express from 'express';
import MeasurementController from '../controllers/measurement.controller.js';

const router = express.Router();

router.post('/', MeasurementController.createMeasurement);
router.get('/device/:deviceId', MeasurementController.getMeasurementsByDeviceId);

export default router;