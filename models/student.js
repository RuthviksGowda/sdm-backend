//import

//schema creation
//export

import  mongoose  from "mongoose";
const  studentSchema=new mongoose.Schema({
sname :{type:String},
sphone : {type:Number},
semail :{type:String},
spasword:{type:String}

})
export default mongoose.model("student",studentSchema)