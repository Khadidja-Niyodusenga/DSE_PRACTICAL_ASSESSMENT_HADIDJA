import { db } from "../database/db.js"; 
export const addVehicle = (req, res) => { 
  const { userId,plateNumber,vehicleType } = req.body; 
 
  db.query( 
    "INSERT INTO vehicle (userId,plateNumber,vehicleType ) VALUES (?,?, ?)", 
    [userId,plateNumber,vehicleType ], 
    (err) => { 
      if (err) return res.json({ error:err }); 
      res.json({ message: "vehicle added successfully" }); 
} 
); 
}; 
export const getVehicle = (req, res) => { 
db.query("SELECT * FROM vehicle", (err, result) => { 
if (err) return res.json({ error: err }); 
res.json(result); 
}); 
};
export const updateVehicle = (req, res) => { 
const { id } = req.params; 
const { userId,plateNumber,vehicleType } = req.body; 
db.query( 
"UPDATE vehicle SET userId=?, plateNumber=?, vehicleType=? WHERE vehicleId=?", 
[userId,plateNumber,vehicleType, id], 
(err) => { 
if (err) return res.json({ error: err }); 
res.json({ message: "vehicle updated successfully" }); 
} 
); 
}; 
export const deleteVehicle = (req, res) => { 
const { id } = req.params; 
db.query("DELETE FROM vehicle WHERE vehicleId=?", [id], (err) => { 
if (err) return res.json({ error: err }); 
res.json({ message: "vehicle deleted successfully" }); 
}); 
};
export const getVehiclebyId =(req,res)=>{
  const {id}=req.params;
  db.query("SELECT *FROM vehicle where vehicleId=?",[id],(err,result)=>{
    if(err) return res.json({error:err});
    return res.json(result);
    });
  
  };