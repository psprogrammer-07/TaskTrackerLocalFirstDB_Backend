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
    {taskId:1,category:"COLLEGE", task:"Put Record",description:"take a printout and put a record"},
    {taskId:2,category:"COLLEGE", task:"HomeWork",description:"complete the home work"}
]

app.get("/get-tasks", async (req,res)=>{
    console.log(myTasks);

    await sleep(500);


    res.status(200).json(myTasks);

});

app.post("/post-task",async (req,res)=>{

        var {category,task,description}=req.body;

        if(!task){
            res.status(201).json({message:"Task name is required "});
        }

        const newTask={
            taskId:myTasks.length+1,
            task:task,
            category :category,
            description:description
        }

        myTasks.push(newTask);

        console.log(myTasks);

        

        res.sendStatus(400);
});

app.put("/update-task/:id",(req,res)=>{

    const takId=parseInt(req.params.id);
    console.log(takId);

    var {category,task,description}=req.body;

    console.log({category,task,description});



    myTasks[takId].category=category;
    myTasks[takId].task=task;
    myTasks[takId].description=description;

   res.sendStatus(200);

});

app.delete("/delete-task/:id",(req,res)=>{

    const target=parseInt(req.params.id);

    var tempTasks=myTasks.filter(a=> a.taskId!=target);

    myTasks=tempTasks;

    console.log("Tasks left:", myTasks);

    res.sendStatus(200);

});

app.listen(3000,() =>{
    console.log("Server listening on 3000");
});
