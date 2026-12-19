 import express from "express"
 import { connectDb }from "./DB.js"
 import router from "./routes/productRoute.js"
 import cors from "cors"
 //creating express instance
 const app=express()
 // .use() register middlewaer
 app.use (express.json())
connectDb()
app.use(cors())
app.use("/api",router)
 app.listen(5000, ()=>{
    console.log(" my express application running on 5000")
 })
