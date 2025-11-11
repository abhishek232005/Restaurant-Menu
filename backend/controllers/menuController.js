const MenuItem = require("../Models/MenuItem");


// Add menu item
const Addmenuitem = async (req,res) =>{
try {

    const item = await MenuItem.create(req?.body);
  res.status(201).send({message:"Menu Add SuccessFully",item,success: true})
} catch (error) {
    console.log(error);
        res.status(501).send({message:error.message})
}
}


// Get all menu items

const Allmenuitem = async (req,res) =>{
    try {
        const getitem = await MenuItem.find()
        res.status(201).send(getitem);
    } catch (error) {
        console.log(error);
        res.status(501).send({message:error?.message})
    }
}


const updateMenuItem = async (req,res) => {
    try {
        const _id = req?.params?._id
        const updateItem = await MenuItem.findByIdAndUpdate(_id,{name,description,price,category})
            res.status(201).send({message:"MenuItem Updated SuccessFully",updateItem, success:true})
    } catch (error) {
        console.log(error);
        res.status(501).send({message:error?.message})
    }
}

const DeleteMenuItem = async (req,res) =>{
    try {
        const _id = req?.params?._id
        const deleteitem = await MenuItem.findByIdAndDelete(_id)
        res.status(201).send({message:"MenuItem Delete SuccessFully",deleteitem,success: true})
    } catch (error) {
         console.log(error);
        res.status(501).send({message:error?.message})
    }
}

module.exports = {Addmenuitem,Allmenuitem,updateMenuItem,DeleteMenuItem}