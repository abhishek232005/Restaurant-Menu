const express = require("express")
const { register, Login } = require("../controllers/userController")

const userrouter = express.Router()

userrouter.post('/register',register)
userrouter.post('/login',Login)


module.exports = userrouter