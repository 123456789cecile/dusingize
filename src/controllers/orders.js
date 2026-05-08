import Orders from "../database/models/orders.js";
//get all orders of the system
export const getAllOrders=async(req,res)=>{
      try{
const getAllOrders=await Orders.findAll();
res.status(200).json(getAllOrders);
console.log("all orders who are in system are:",getAllOrders)
    }catch(error){
res.status(500).json({error:error.message});

    }
}
//get single order
export const singleOrders=async(req,res)=>{
    try{
        const product=await Orders.findByPk(req,Params.id);
        if(!Orders){
            return res.status(404).json({message:"order not found"})
        }
        res.status(200).json(Orders);
    }catch (error){
        res.status(500).json({error:error.message})
    }
}
//create order
export const createOrders=async(req,res)=>{

    try{
        const existingOrders= await Orders.findOne({where:{orders:OrdersData.name}})
        if(existingOrders){
            return res.status(400).json({message:" for that order name already created"})
        }
        const orders=await Orders.create({...OrdersData});
        res.status(201).json({message:"this order is created successfully"});
    }catch(error){
        res.status(500).json({error:error.message});
    }
}
//update
export const updateOrders=async(req,res)=>{
    try{
        const existingOrders=await Orders.findByPk(req.Params.id);
        if(!existingOrders){
            return res.status(404).json({message:"order is updated"});
        }
        await existingOrders.update(req.body);
        res.status(200).json({message:"order updated successfully".existingOrders});
    }catch(error){
        res.status(500).json({error:error.message});
    }
}
//delete orders
export const deleteOrders=async(req,res)=>{
    try{
const findOrders=await Orders.findByPk(req.Params.id);
if(!findOrders){
    return res.status(404).json({message:"order not found"})
}await Orders.destroy();
res.status(500).json({error:error.message})
    }catch(error){

    }
}  

    

