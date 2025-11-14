import type { Request, Response } from "express";
import { products } from "../models/productModel.ts";
import mongoose, { Types } from "mongoose";

export async function getProducts(req: Request, res: Response): Promise<void> {
    try {

        const result = await products.find({})
        if (!result) {
            res.status(201).json({ message: "there no products", success: false })
            return;
        }
        res.status(200).json({
            message: result,
            success: true
        })

    } catch (error) {
        console.log(error)
    }
}

export async function postProduct(req: Request, res: Response): Promise<void> {
    try {

        const { name, price, quantity } = req.body;
        const productExist = await products.findOne({ name });
        if (productExist) {
            res.json({ message: 'product already exist', success: false })
            return;
        }
        const result = await products.create({
            name, price, quantity
        })

        res.status(200).json({ message: result, success: true })


    } catch (error) {
        console.log(error)
    }
}

 interface UseParams {
            id : string;
        }

export async function putProduct(req: Request<UseParams>, res: Response): Promise<void> {
    try {
       
        const id = req.params.id
      
        const result = await products.findByIdAndUpdate(id, req.body)
        if (!result) {
            res.status(404).json({ message: 'not found the product', success: false })
            return;
        }
        res.status(200).json({
            message: 'updated',
            success: true
        })
    } catch (error) {
        console.log(error)
    }
}


export async function deleteProduct(req: Request<UseParams>, res: Response): Promise<void> {
    try {
        const id = req.params.id
        const result = await products.findByIdAndDelete(id);
        if (!result) {
            res.status(404).json({ message: 'not found the product', success: false })
            return;
        }
        res.status(200).json({
            message: 'product deleted',
            success: true
        })
    } catch (error) {
        console.log(error)
    }
}
