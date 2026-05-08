
import Orders from "../models/orders.js";
export const seedOrders = async ()=>{
    const orders = [
        {
            Name:"pents",
            quantity:"45",
            price:"5000frw",
            order_date:"23/2/20007",
        
            

        },
        {
            Name: "t-shirt",
            quantity:"50cm",
            price:"4500",
            order_date:"23/7/2007"
        
        },
        {
            Name: "shirt",
            quantity:"30cm",
            price:"5500",
            order_date:"2/5/2008"

        }
        
    ];
    await Orders.bulkCreate(orders, {ignoreDuplicates: true});
}