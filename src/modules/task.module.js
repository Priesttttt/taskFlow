import mongoose, { Schema } from "mongoose";

const taskSchema = new Schema({
   title : {
    type : String,
     required : true
   },
   description : {
    type : String
   },
    status : {
    type : String,
    enum : ["todo" , "in-progress" , "done"],
   default : "todo"
},
  priority : {
    type : String,
    enum : ["low" , "high" , "medium"],
    default : "medium"
   },
   dueDate :{
    type : Date,
   },
   user : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
    required : true
   }


} , {timestamps : true})

const Task = mongoose.model("Task" , taskSchema)
export default Task;