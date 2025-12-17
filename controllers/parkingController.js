import { db } from "../database/db.js"; 

function timeToHours(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours + minutes / 60;
}

function calculateParking(entryTime, exitTime) {
  const entry = timeToHours(entryTime);
  const exit = timeToHours(exitTime);

  if (exit <= entry) {
    throw new Error("Exit time must be greater than entry time");
  }

  const totalHours = Math.ceil(exit - entry);

  let totalAmount = 1500;
  if (totalHours > 1) {
    totalAmount += (totalHours - 1) * 1000;
  }

  return {
    totalHour: totalHours,
    totalAmount
  };
}


export const addParking = (req, res) => {
  const { userId, vehicleId, entryTime, exitTime } = req.body;

  try {
    // calculate on server
    const { totalHour, totalAmount } = calculateParking(entryTime, exitTime);

    db.query(
      "INSERT INTO parkingrecord (userId, vehicleId, entryTime, exitTime, totalHour, totalAmount) VALUES (?, ?, ?, ?, ?, ?)",
      [userId, vehicleId, entryTime, exitTime, totalHour, totalAmount],
      (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "parking record added successfully" });
      }
    );
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getParkingRecord = (req, res) => { 
db.query("SELECT * FROM parkingrecord", (err, result) => { 
if (err) return res.json({ error: err }); 
res.json(result); 
}); 
};
export const updateParkingRecord = (req, res) => { 
const { id } = req.params;
  const { userId, vehicleId, entryTime, exitTime } = req.body;

  try {
    const { totalHour, totalAmount } = calculateParking(entryTime, exitTime);

    db.query(
      `UPDATE parkingrecord 
       SET userId=?, vehicleId=?, entryTime=?, exitTime=?, totalHour=?, totalAmount=?
       WHERE recordId=?`,
      [userId, vehicleId, entryTime, exitTime, totalHour, totalAmount, id],
      (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "parking record updated successfully" });
      }
    );
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}; 
export const deleteParkingRecord = (req, res) => { 
const { id } = req.params; 
db.query("DELETE FROM parkingrecord WHERE recordId=?", [id], (err) => { 
if (err) return res.json({ error: err }); 
res.json({ message: "parking record deleted successfully" }); 
}); 
};
export const getParkingRecordbyId =(req,res)=>{
  const {id}=req.params;
  db.query("SELECT *FROM parkingrecord where recordId=?",[id],(err,result)=>{
    if(err) return res.json({error:err});
    return res.json(result);
    });
  
  };