import dotenv from "dotenv";
dotenv.config();
import { db } from "../database/db.js"; 
import bcrypt from "bcrypt"; 
import jwt from "jsonwebtoken";

export const register = (req, res) => { 
  const { fullname, phone, role,password } = req.body; 
 
  bcrypt.hash(password,10,(err,hash)=>{
    if (err) return res.json({Error:"failed to hash password!"});
 db.query( 
      "INSERT INTO user (fullname, phone, role,password) VALUES (?, ?, ?,?)", 
      [fullname, phone, role,hash], 
      (err) => { 
        if (err) return res.status(500).json({ error:err }); 
        return res.json({ message: "User registered successfully" }); 
      } 
       ); 
  });
   };

export const login = (req, res)=>{
    const {fullname,phone, password} = req.body;
    db.query(
        "SELECT * FROM user WHERE  fullname=? AND phone=?",
        [fullname,phone],
        (err,result)=>{
            if (err)return res.json({error:err});
            if (result.length===0)return res.json({message:"User not found"});
            bcrypt.compare(password,result[0].password, (err,match)=>{
                if (!match)return res.json({message:"Incorrect password"});

                const token=jwt.sign(
                    {id:result[0].userId},
                    process.env.JWT_SECRET,
                    {expiresIn:"1d"}
                ); 
                return res.json({message:"Login successful", token});
            });
        }
    )
};