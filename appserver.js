require("dotenv").config();

const express = require("express");
const app = express();
const emailRoutes = require("./router/routerEmail");



app.use(express.json());

app.use("/api/email", emailRoutes);



app.listen(3000,()=>{
    console.log("Servidor na porta 3000");
})