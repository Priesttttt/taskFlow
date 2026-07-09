import Task from "../modules/task.module.js"


export const createTask = async (req , res)=>{
    try{
        const {title , description , status , priority , dueDate } = req.body;

        const task = await Task.create({
        title , 
        description,
        status,
        priority,
        dueDate,
        user : req.user.id
        })
      res.status(201).json(task);
    }
    catch(err){
          return res.status(500).json({message : err.message})
    }
}

export const  getTasks = async (req , res) =>{
    try{
      const tasks = await Task.find({user : req.user.id})
     res.status(200).json(tasks);

    }
    catch(err) {
           return res.status(500).json({message : err.message})
    }
}
export const getTaskById = async (req , res )=>{

    try{
       const idTask = await Task.findById(req.params.id)

         if(!idTask){
        return res.status(404).json({
            message : "yea cant even bring ids ewwww"
        })  
    }
     
    if(idTask.user.toString() !==  req.user.id){
        return res.status(403).json({ message: "No task found" });
    }

    return res.status(200).json(idTask);
    }
    catch(err){
        return res.status(500).json({
            message : err.message
        })
    }
    
}


export const updateTask = async(req , res)=>{
    try{
        const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to update this task" });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedTask);
    }
    catch(err){
        return res.status(500).json({
            message : err.message
        })
    }
}

export const deleteTask = async (req , res)=>{
    try{
       const task = await Task.findById(req.params.id)

       if(!task){
        return res.status(400).json({
            message : "no such task exist"
        })
       }

       if(task.user.toString() !== req.user.id){
        return res.status(400).json({
            message :"no such task exist "
        })
       }

       const deltask = await Task.findByIdAndDelete(
          req.params.id 
       )

       return res.status(200).json({
        message : "deleted"
       });
    }
    catch(err){
        return res.status(500).json({
            message : err.message
        })
    }
}