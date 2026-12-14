import express from "express";
import DeviceController from "../controllers/device.controller.js";


const router = express.Router();

router.get("/", DeviceController.getDevices);
router.get("/:id", DeviceController.getDeviceById);
router.post("/", DeviceController.createDevice);
router.put("/:id", DeviceController.updateDevice);
router.delete("/:id", DeviceController.deleteDevice);

export default router;