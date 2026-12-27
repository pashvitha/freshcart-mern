const mongoose=require('mongoose')

const productschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    } ,

    category:{
        type:String,
        enum:["Fruits","Vegetables","Dairy","Bakery"]
    } ,
    unit:{
        type:String
    },

    price:{
        type:Number,
        required:true,
        min:0,
        validate:Number.isInteger
    },
    stock:{

        type:Number,
        required:true,
        validate:Number.isInteger,
        min:0

    },
    // image:{
    //     type:String

    // }
})

const Product=mongoose.model("Product",productschema)
module.exports=Product; 