import express from "express"
import { addProduct , getproduct,getSingleItem,deleteProduct,updateProduct } from "../controller/productController.js"
const router=express.Router()
//routing

router.post("/add",addProduct)
router.get("/ret",getproduct)
router.get("/single/:id",getSingleItem)
router.delete("/delete/:pid",deleteProduct)    
router.put("/update/:prid",updateProduct)
export default router