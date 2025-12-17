import express from "express"; 
 import { authenticateToken,isDriver,isParkingManager } from "../middleware/authMiddleWare.js";
import {addParking, getParkingRecord, updateParkingRecord, deleteParkingRecord,getParkingRecordbyId } from 
"../controllers/parkingController.js";
const router = express.Router(); 
router.post("/",authenticateToken,isParkingManager, addParking); 
router.get("/", authenticateToken,isDriver,isParkingManager,getParkingRecord);
router.get("/:id", authenticateToken,isDriver, isParkingManager,getParkingRecordbyId); 
router.put("/:id",authenticateToken,isParkingManager, updateParkingRecord); 
router.delete("/:id", deleteParkingRecord); 
export default router;