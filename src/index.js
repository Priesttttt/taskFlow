import dotenv from "dotenv"
import express from "express"
import app from "./app.js"
import connectDB from "./db/db.js"

dotenv.config();

const Port = process.env.PORT || 9000

connectDB()
.then(()=>{
   app.listen(Port , ()=>{
    console.log(`server is running at ${Port}`);
    })
     
})
.catch((err) => {
    conssole.log("DB has problems starting up " , err)
})

