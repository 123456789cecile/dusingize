
import User from "../database/models/user.js";
import bcrypt, { hash } from "bcrypt"
//get all users of the system
export const getAllUsers=async(req,res)=>{
    try{
const allUsers=await User.findAll();
res.status(200).json(allUsers);
console.log("all users who are in system are:",allUsers)
    }catch(error){
res.status(500).json({error:error.message});

    }
}
//get single user
export const singleUsers=async(req,res)=>{
    try{
        const user = await User.findByPk(req.params.id);
        if(!user){
            return res.status(404).json({message:"usernot found"})
        }
        res.status(200).json(user);
    }catch (error){
        res.status(500).json({error:error.message})
    }
}
//create user
export const createUsers=async(req,res)=>{

    try{
        const{password,...UserData}=req.body;
        const existingUser= await User.findOne({where:{email:UserData.email}})
        if(existingUser){
            return res.status(400).json({message:"user for that email already created"})
        }
        const hashPassword=await bcrypt.hash(password,10);
        const user=await User.create({...UserData,password: hashPassword});
        res.status(201).json({message:"user account created successfully"});
    }catch(error){
        res.status(500).json({error:error.message});
    }
}
//update
export const updateUser=async(req,res)=>{
    try{
        const existingUser=await User.findByPk(req.query.id);
        if(!existingUser){
            return res.status(404).json({message:"User is not updated"});
        }
        await existingUser.update(req.body);
        res.status(200).json({message:"user updated successfully".existingUser});
    }catch(error){
        res.status(500).json({error:error.message});
    }
}
//delete user
export const deleteUser=async(req,res)=>{
    try{
const findUser=await User.findByPk(req.Params.id);
if(!findUser){
    return res.status(404).json({message:"user not found"})
}await User.destroy();
res.status(500).json({error:error.message})
    }catch(error){

    }
}