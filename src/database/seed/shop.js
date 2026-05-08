
import Shop from "../models/shop.js";
export const seedShop = async ()=>{
    const shop = [
        {
            Name: "pentsshop",
            description:"sells male clothes especially pents",
            contact:"0787776435",
            owner:"karenzi frank",
            location:"kayonza"
        },
        {
            Name: "shirts shop",
            description:"sells male clothes especially shirts",
            contact:"0781256435",
            owner:"kwizera lemi",
            location:"ngoma"
        
        },
        {
            Name: "t-shirts shop",
            description:"sells male clothes especially t-shirts",
            contact:"0785476735",
            owner:"cyusa josua",
            location:"rwamagana"

        }
        
    ];
    await Shop.bulkCreate(shop, {ignoreDuplicates: true});
}