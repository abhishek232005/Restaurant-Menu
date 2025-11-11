const User =  require("../Models/User")
const bcrptjs = require("bcryptjs")
const jwt = require("jsonwebtoken")
const secorthekey = "abhishek2309"

const register = async (req,res)=>{
    try {
        const {name,email,password,role} = req.body
        if(!name || !email || !password || !role){
            res.status(401).send({message:"name or email or password or role is required"})
        }

        const finduser = await User.findOne({email:email})
        if(finduser){
            res.status(200).send({message:"Email Already Exist"})
        }

        const hashpassword = await bcrptjs.hash(password,12)

        const newuser = await User.create({
            name,
            email,
            password:hashpassword,
            role
        })

        const token = jwt.sign({id:newuser._id},secorthekey,{expiresIn:"2d"})
        res.status(201).send({message:"User registered",newuser,token,
            success: true,})

    } catch (error) {
        console.log(error);
        res.status(501).send({message:error.message})
    }
}


const Login = async (req,res) =>{
    try {
        const {email,password} = req.body
        if(!email || !password){
            res.status(401).send({message:"email or password is required"})
        }

        const userone = await User.findOne({email:email})
        if(userone){
            const compare_password = bcrptjs.compare(password,userone.password)
            if(!compare_password){
                res.status(401).send({message:"Invailed password"})
            }
        }

        const token = jwt.sign({id:userone._id}, secorthekey,{expiresIn:"2d"})

        res.status(201).send({
            message:"Login successfull",
            userone,
            token,
            success:true
        })
    } catch (error) {
         console.log(error);
        res.status(501).send({message:error.message})
    }
}





module.exports = {register,Login}