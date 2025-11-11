const express = require("express")
const authenticate = require("../Middlware/auth")
const { Placeanorder, Getusersorders, Getallorders, orderUpdate } = require("../controllers/orderController")
const CheckRoles = require("../Middlware/role")

const orderrouter = express.Router()

orderrouter.post("/orders",authenticate,Placeanorder)
orderrouter.get('/orders',authenticate,Getusersorders)
orderrouter.patch('/orderUpdate/:id',authenticate,orderUpdate)

orderrouter.get("/admin/orders",authenticate,CheckRoles("admin"), Getallorders)

module.exports = orderrouter