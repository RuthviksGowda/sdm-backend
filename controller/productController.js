
//import
// lgic(n number)exort
//data access
//mongodb function excute->schema.fun()
import student from"../models/student.js";
import product from"../models/product.js";
export const addProduct=async(req,res)=>{
    try {
    const{pname,pprice,pimage}=   req.body;
     const newProduct= await product.create({ 
        pname:pname,
        pprice:pprice,
        pimage:pimage
     })
     res.json({
        maessage:"data added",
        success:true
     })
   
    } catch (error) {
        console.log(error)
         res.json({
        maessage:"data in not added",
        success:false
        
    })

}
}
//retrive all data

export const getproduct=async(req,res)=>{
    
    try {
        const products=await product.find()
        res.json({
            maessage:"data retrivid",
            success:true,
            data: products
        })
    } catch (error) {

     res.json({
            maessage:"data not retrivid",
            success:false , 
           
    })
    }
}
//single data use id
export const getSingleItem=async(req,res)=>{
    try {
        const prodId=req.params.id;
        const prodData=await product.findById(prodId)
            res.json({
                maessage:"i got data",
                success:true,
                data:prodData
            })
        
    } catch (error){
        console.log(error)
        res.json({
             maessage:"i didnt got data",
                success:false,
        })
        
    }
}

//delete
export const deleteProduct=async(req,res)=>{
    try {
        const prodId=req.params.pid;
        const prodData=await product.findByIdAndDelete(prodId)
              res.json({
              maessage:"data deleted",
                success:true
})
    } catch (error) {
     console.log(error)   
     res.json({
        maessage:"faild to data deleted",
                success:false
     })
    }
}

//update
export const updateProduct=async(req,res)=>{
    try {
        const prodId=req.params.prid;
        const { pname, pprice, pimage}=req.body;
        const upData=await product.findByIdAndUpdate(
            prodId,{
                pname:pname,
                pprice:pprice,
                pimage:pimage
            },{new:true}
            
        )
res.json({
    message:"data updated",
    success:true,
    data:upData
})
        
    } catch (error) {
    console.log(error)
      res.json({
        message:"data not updated",
        success:false
      })  
    }
}