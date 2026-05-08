import Product from "../database/models/product.js";
//get all products of the system
export const getAllProduct=async(req,res)=>{
      try{
const allProduct=await Product.findAll();
res.status(200).json(allProduct);
console.log("all product who are in system are:",allProduct)
    }catch(error){
res.status(500).json({error:error.message});

    }
}
//get single product
export const singleProduct=async(req,res)=>{
    try{
        const product=await Product.findByPk(req,Params.id);
        if(!product){
            return res.status(404).json({message:"product not found"})
        }
        res.status(200).json(product);
    }catch (error){
        res.status(500).json({error:error.message})
    }
}
//create product
export const createProduct=async(req,res)=>{

    try{
        const existingProduct= await Product.findOne({where:{product:ProductData.name}})
        if(existingProduct){
            return res.status(400).json({message:" for that product name already created"})
        }
        const product=await Product.create({...ProductData});
        res.status(201).json({message:"this product is created successfully"});
    }catch(error){
        res.status(500).json({error:error.message});
    }
}
//update
export const updateProduct=async(req,res)=>{
    try{
        const existingProduct=await Product.findByPk(req.Params.id);
        if(!existingProduct){
            return res.status(404).json({message:"product is updated"});
        }
        await existingProduct.update(req.body);
        res.status(200).json({message:"product updated successfully".existingProduct});
    }catch(error){
        res.status(500).json({error:error.message});
    }
}
//delete product
export const deleteProduct=async(req,res)=>{
    try{
const findProduct=await Product.findByPk(req.Params.id);
if(!findProduct){
    return res.status(404).json({message:"product not found"})
}await Product.destroy();
res.status(500).json({error:error.message})
    }catch(error){

    }
}  

    

