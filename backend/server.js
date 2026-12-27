const express=require('express')
const connectdb=require('./config/connection')
const cors=require('cors')
const bodyparser=require('body-parser')
const app=express();

app.use(cors())
app.use(bodyparser.json())

connectdb()
app.listen(5000,()=>{
    console.log("server running on port 5000")
}) 

