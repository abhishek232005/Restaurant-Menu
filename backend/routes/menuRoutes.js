const express = require("express")
const authenticate = require("../Middlware/auth")
const { Addmenuitem, Allmenuitem, updateMenuItem, DeleteMenuItem } = require("../controllers/menuController")
const CheckRoles = require("../Middlware/role")

const menurouter = express.Router()

menurouter.post("/addmenuitem",authenticate,CheckRoles("admin"),Addmenuitem)
menurouter.get("/allmenuitem",authenticate,Allmenuitem)
menurouter.patch("/updatemenuitem",authenticate,CheckRoles("admin"),updateMenuItem)
menurouter.delete("/deletemenuitem",authenticate,CheckRoles("admin"),DeleteMenuItem)




module.exports = menurouter