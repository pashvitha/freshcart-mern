const express=require('express')
const router=express.Router();
import getproducts from "../controllers.js/productcontroller";
import createorder from "../controllers.js/ordercontroller"


router.get("/products",async(req,res,next)=>{
    try{
        res.json({getproducts})
    }catch(error){
        next(error)
    }
})

// router.post("/cart/quote",async(req,res,next)=>{
//     try{
//         res.json({getcartquote}) 
//     }catch(error){
//         next(error)
//     }
// })

router.post("/orders",async(req,res,next)=>{
    try{
        res.json({createorder})
    }catch(error){
        next(error)
    }
})

module.exports=router 