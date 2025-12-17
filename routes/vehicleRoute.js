import express from "express"; 
 import { authenticateToken,isDriver,isParkingManager } from "../middleware/authMiddleWare.js";
import { addVehicle, getVehicle, updateVehicle, deleteVehicle,getVehiclebyId } from 
"../controllers/vehicleController.js"; 
const router = express.Router(); 
router.post("/",authenticateToken, addVehicle); 
router.get("/", authenticateToken,getVehicle);
router.get("/:id",authenticateToken,getVehiclebyId); 
router.put("/:id",authenticateToken, updateVehicle); 
router.delete("/:id",authenticateToken, deleteVehicle); 
export default router;