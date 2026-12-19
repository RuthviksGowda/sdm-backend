import mongoose from "mongoose";
const  productSchema=new mongoose.Schema({
pname :{type:String},
pprice : {type:Number},
pimage :{type:String},


})
export default mongoose.model("product",productSchema)
