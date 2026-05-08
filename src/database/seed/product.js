
import Product from "../models/product.js";
export const seedProduct = async ()=>{
    const product = [
        {
            Name: "pent",
            size:"45",
            price:"5000frw",
            phone:"078699875",
            forshop:"pents",
            type:"pentshop",
            description:"especially for pents"

        },
        {
            Name: "t-shirt",
            size:"50cm",
            price:"4500",
            phone:"078699965",
            forshop:"t-shirts",
             type:"t-shirtshop",
            description:"especially for t-shirt"
        
        },
        {
            Name: "shirt",
            size:"30cm",
            price:"5500",
            phone:"078645965",
            forshop:"shirts",
             type:"shirtshop",
            description:"especially for shirts"

        }
        
    ];
    await Product.bulkCreate(product, {ignoreDuplicates: true});
}