import express ,{ Router } from "express";
import { deleteProduct, getProducts, postProduct, putProduct } from "../controllers/productController.ts";



const router : Router = express.Router();

router.get('/product',getProducts);
router.post('/product',postProduct);
router.put('/product/:id',putProduct);
router.delete('/product/:id',deleteProduct);


export default router;

