import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoute from "./routes/userRoute.js";
import vehicleRoute from "./routes/vehicleRoute.js";
import parkingRoute from "./routes/parkingRoute.js";
import bodyParser from "body-parser";
const app=express();
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

app.use("/auth",userRoute);
app.use("/veh",vehicleRoute);
app.use("/pak",parkingRoute );
app.listen(4500,()=>console.log("My server is running on 4500 port"));
