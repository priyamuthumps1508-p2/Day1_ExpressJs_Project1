const express=require("express");
const app=express();
const port=3000;
//middleware to read json 
app.use(express.json());
//Home route
app.get("/",(req,res)=>{
    res.send("My First API is running");
})
//smaple GET rotue
//app.get("/students",(req,res)=>{
    const students=[
        {id:1,name:"Saastha",marks:99},
        {id:2,name:"Priya",marks:80}
    ]
   // res.json(students);
//})
// GET route
app.get("/students", (req, res) => {

    res.json(students);
});
//sample POST route
app.post("/students",(req,res)=>{
    const newStudent=req.body;
     students.push(newStudent);
    res.status(201).json({
        message:"Students added successfully",
        data:newStudent
    })
})
//start Server
app.listen(port,()=>{
    console.log(`server is running with port ${port}`);
})