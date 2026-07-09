import mongoose from "mongoose";
import DB_NAME from "../constants.js"

const connectDB = async () =>{
    try{
          const ci = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
          console.log(`wooahoo DB connected ${ci.connection.host}`)
    }
    catch(err){
        console.log("opps!! connect to db failed" , err)
    }
}

export default connectDB;