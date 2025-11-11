const express = require("express")
require("../Backend/config/db")
const userrouter = require("../Backend/routes/userRoutes")
const menurouter = require("../Backend/routes/menuRoutes")
// const orderrouter = require("../Backend/routes/orderRoutes")
 const app = express()
 const PORT = 4000;
const cors = require("cors")
const orderrouter = require("./routes/orderRoutes")
app.use(express.json()); 
app.use(
    cors({
      origin: 'http://localhost:3000',
    })
  );

app.use("/api/auth",userrouter)
app.use("/api",menurouter)
app.use('/api',orderrouter)



 app.listen(PORT,()=>{
    console.log(`Server is Run ${PORT}`);
    
 })