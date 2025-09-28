const express = require ("express");
const app = express();
const cors = require("cors");

require("dotenv").config();
require("./connection/conn");
const userApis = require("./controllers/user");
const taskApis =  require("./controllers/task");

const cookieParser = require("cookie-parser");

app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));


app.use(cookieParser());

app.get("/", (req,res)=>{
    res.send("helo backend developer")
});

                //api
app.use("/api/v1", userApis);
app.use("/api/v1", taskApis);


app.listen(`${process.env.PORT}`, ()=>{
    console.log(`servet started at PORT = ${process.env.PORT}`);
})