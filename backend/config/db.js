const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://abhishekgwala2005_db_user:abhishek2309@cluster0.k2dptbl.mongodb.net/?appName=Cluster0").then(()=>{
    console.log("Mongoose contended SuccessFully");
    
}).catch((err)=>{
    console.log("Mongoose Not contended",err);
    
})