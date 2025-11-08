const express = require("express");
const {connectToMongoDB} = require("./src/config/db");
const {handleURLEncodedMiddleware, handleJsonMiddleware} = require("./src/middlewares/urlMiddleware");
const {URLRouter} = require("./src/routes/urlRoutes");
require("dotenv").config();
const app = express();

//* Check1: Connect to DB
connectToMongoDB("mongodb://127.0.0.1:27017/snippy").then(()=>{
    console.log("connected to database successfully");
})

//* Check2: Middleware
app.use(handleJsonMiddleware());
app.use(handleURLEncodedMiddleware());

//* Check3: Routing
app.use("/", URLRouter);
app.use("/api", (req, res)=>{
    console.log("request received");
    res.json({msg:"sucess"});
});

//* Check4: Starting Server
app.listen(process.env.PORT, ()=>{
    console.log("Connected to server: ", process.env.PORT);
})