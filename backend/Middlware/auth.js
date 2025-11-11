const jwt = require("jsonwebtoken")
const User = require("../Models/User")

const authenticate = async (req,res,next)=>{
    try {
        const {token} = req.headers
        if(!token){
            res.status(401).send({message:"Token is required"})
        }

        const decode = jwt.verify(token,"abhishek2309")
        console.log(decode);

        const finduser = await User.findOne({_id:decode.id})
    
        
        if(!finduser){
            res.status(401).send({message:"User Not Found"});
        }

        req.user = finduser
        next();
    } catch (error) {
        console.log(error);
        res.status(501).send({message:error.message})
        
    }
}


module.exports = authenticate