const express= require("express");

const app=express();

app.get("/",(req,res)=>{
    res.send("Hello from Express!");
});


app.get("/about",(req,res)=>{
    res.send("Hello from Page");
});



app.get("/contact",(req,res)=>{
    res.send("contact page");
});


app.listen(8000,()=>{
    console.log("Server running on http://localhost:8000");
});