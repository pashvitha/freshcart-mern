const mongoose=require('mongoose')

const orderschema=new mongoose.Schema({
    items:[{
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"product",
            required:true

        } ,
        name:{
            type:String,
            required:true
        },
        price:{
            type:Number,
            required:true
        },
        qty:{
            type:Number,
            required:true
        }
    }],

    subtotal:{
        type:Number,
        required:true
    },
    deliveryfee:{
        type:Number,
        required:true
    },
    discount:{
        type:Number,
        required:true
    },
    total:{

        type:Number,
        required:true
    },
    coupon:{
        type:String,
        default:null
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
    
})