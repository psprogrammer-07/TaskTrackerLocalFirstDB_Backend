const express= require("express");
const cros=require("cors");

const app= express();
app.use(cros())
app.use(express.urlencoded({extended:false}))
app.use(express.json())


const sleep = (milliseconds) => {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
};

var myTasks=[
    

]

app.get("/tasks", async (req,res)=>{
    console.log(myTasks);

    await sleep(500);


    res.status(200).json(myTasks);

});

app.post("/task/sync", async (req, res) => {
  try {
    const { unsyncTask } = req.body;
    console.log(`received data: `,unsyncTask);


        const exists = myTasks.some(task => task.taskId === unsyncTask.taskId);

        if (!exists) {
        myTasks.push(unsyncTask);
        console.log(unsyncTask ," pushed");
        } 
    

    console.log(`all task after load:`, myTasks);



    
    res.status(200).json({ message: "Sync successful!" });

  } catch (error) {
    console.error("Error syncing tasks:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.put("/task/sync-update/:id",(req,res)=>{

    var {updatedTask}=req.body;
    const id=parseInt(req.params.id);
    console.log("update id: ",id);

    console.log("update task: ",updatedTask);

   
     
         const index = myTasks.findIndex(t => t.taskId == id);
         console.log(index);

    if (index !== -1) {
      myTasks[index] = {
        ...myTasks[index], 
        category: updatedTask.category,
        task: updatedTask.task,
        description: updatedTask.description,
      };

      console.log("Updated:  ",updatedTask.taskId);
    } 

    console.log(`all task after update:`, myTasks);

     

   res.sendStatus(200);

});

app.delete("/task/sync-delete/:id",(req,res)=>{

    const taskId=parseInt(req.params.id);

   
    console.log("delete task ID : ",taskId);

   
 
    let index=myTasks.findIndex(t=> t.taskId== taskId);

     if(index!=-1){
        console.log("deleted :", myTasks[index]);
        myTasks.splice(index,1);
        
     }


     console.log(`all task after delete:`, myTasks);


    res.sendStatus(200);

});

app.listen(3000,() =>{
    console.log("Server listening on 3000");
});
