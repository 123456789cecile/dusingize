import Shop from "../database/models/shop.js";
//get all shops of the system
export const getAllShops=async(req,res)=>{
      try{
const getAllShops=await Shop.findAll();
res.status(200).json(getAllShops);
console.log("all shops who are in system are:",getAllShops)
    }catch(error){
res.status(500).json({error:error.message});

    }
}
//get single shop
export const singleShop=async(req,res)=>{
    try{
        const shop=await Shop.findByPk(req,Params.id);
        if(!shop){
            return res.status(404).json({message:"shop not found"})
        }
        res.status(200).json(shop);
    }catch (error){
        res.status(500).json({error:error.message})
    }
}
//create shop
export const createShop=async(req,res)=>{

    try{
        const existingShop= await Shop.findOne({where:{shop:ShopData.name}})
        if(existingShop){
            return res.status(400).json({message:" for that shop name already created"})
        }
        const shop=await Shop.create({...ShopData});
        res.status(201).json({message:"this shop is created successfully"});
    }catch(error){
        res.status(500).json({error:error.message});
    }
}
//update
export const updateShop=async(req,res)=>{
    try{
        const existingShop=await Shop.findByPk(req.Params.id);
        if(!existingShop){
            return res.status(404).json({message:"shop is updated"});
        }
        await existingShop.update(req.body);
        res.status(200).json({message:"shop updated successfully".existingShop});
    }catch(error){
        res.status(500).json({error:error.message});
    }
}
//delete shop
export const deleteShop=async(req,res)=>{
    try{
const findShop=await Shop.findByPk(req.Params.id);
if(!findShop){
    return res.status(404).json({message:"shop not found"})
}await Shop.destroy();
res.status(500).json({error:error.message})
    }catch(error){

    }
}  

    

