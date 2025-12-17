import mysql from "mysql2";

export const db=mysql.createPool({
    host:"127.0.0.1",
    user:"root",
    password:"",
    database:"nscps"
});
db.getConnection((err,connect)=>{

    if(err){console.log("Failed to connect to database!");}
    else{console.log("Connected to database!");}
    return connect.release();
});