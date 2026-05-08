import User from "../models/user.js";
import bcrypt from "bcrypt";
export const seedUser = async ()=>{
    const hashpassword = await bcrypt.hash("password123",10)
    const user = [
        {
            fullName: "deborah",
            email:"deborah@gmail.com",
            phoneNumber:"o781234566",
            location:"nyamirambo",
            gender:"male",
            password:hashpassword,
            age:30,
            location:"kigali",

            date_of_birth:"01/01/2000",
            type:"customer"
        },
        {
            fullName: "deborah",
            email:"deborah@gmail.com",
            phoneNumber:"o781234566",
            location:"nyamirambo",
            gender:"male",
            password:hashpassword,
            age:20,
            location:"kigali",
            date_of_birth:"01/02/2000",
            type:"seller"
        },
        {
            fullName: "deborah",
            email:"deborah@gmail.com",
            phoneNumber:"o781234566",
            location:"nyamirambo",
            gender:"male",
            password:hashpassword,
            age:40,
            location:"kigali",

            date_of_birth:"01/02/2000",
            type:"deliver"
        },
        {
            fullName: "stone",
            email:"stone@gmail.com",
            phoneNumber:"o787778654",
            location:"nyamirambo",
            gender:"male",
            password:hashpassword,
            age:40,
            location:"kigali",

            date_of_birth:"01/02/2000",
            type:"deliver" 
        },
    ];
    await User.bulkCreate(user, {ignoreDuplicates: true});
}