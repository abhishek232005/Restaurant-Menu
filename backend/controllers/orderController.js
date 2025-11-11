const Order = require("../Models/Order")

const Placeanorder = async (req,res) => {
    try {
        const Addorder = await Order.create({
            customer: req?.user?._id,
            items: req.body?.items,
            totalAmount: req.body?.totalAmount
        })
        res.status(201).send({message:"Place an order SuccessFully",Addorder,success:true})
    } catch (error) {
        console.log(error);
        res.status(501).send({message:error?.message})
    }
}

const Getusersorders  = async (req,res) =>{
    try {
        const getorder = await Order.find({customer:req?.user?._id}).populate("items.menuItem")
        res.status(201).send(getorder)
    } catch (error) {
        console.log(error);
        res.status(501).send({message:error?.message})
        
    }
}

const Getallorders = async (req,res) =>{
    try {
        const getallorderAdmin = await Order.find().populate("customer")
        res.status(201).send(getallorderAdmin)
    } catch (error) {
        console.log(error);
         res.status(501).send({message:error?.message})
    }
}
 

const orderUpdate = async (req,res)=>{
    try {
        const _id = req.params.id
        const updateorder = await Order.findByIdAndUpdate(_id,{
            $set:{status: req?.query?.status}
        })

        res.status(201).send({message:"Order Status Update SucessFull", updateorder});
        
    } catch (error) {
        console.log(error);
         res.status(501).send({message:error?.message})
    }
}



module.exports = {Placeanorder, Getusersorders, Getallorders,orderUpdate}