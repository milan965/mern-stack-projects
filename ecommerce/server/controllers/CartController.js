import { Cart } from "../models/cartModel.js"

import {Product} from "../models/productModel.js"

export const getCart = async(req,res) => {
    try{
        const userId = req.id

        const cart = await Cart.findOne({userId}).populate("items.productId");

        if(!cart){
            return res.status(400).send({
                success:false,
                cart : []
            })
        }

        return res.status(200).send({
            success:true,
            cart
        })
    }catch(err){
        return res.status(500).send({
            success : false,
            message : err.message
        })
    }
}

export const addToCart = async(req,res) => {
    try{
        const userId = req.id;
       
        const {productId} = req.body;

        //check product is exists
        const product = await Product.findById(productId);

        if(!product){
            return res.status(400).send({
                success : false,
                message : "Product not found"
            })
        }

        // user cart if exists
        let cart = await Cart.findOne({userId});
        if(!cart){
            cart = new Cart({
                userId,
                items : [{productId,quantity:1,price : product.productPrice}],
                totalPrice : Number(product.productPrice)
            })
        }else{
            //find if product is already in the cart
            const itemIndex = cart.items.findIndex((item)=> item.productId.toString() === productId)

            if(itemIndex > -1){
                cart.items[itemIndex].quantity += 1;
            }else{
                //if new product
                cart.items.push({
                    productId,
                    quantity:1,
                    price:Number(product.productPrice)
                })
            }

            //calculate total price
            cart.totalPrice = cart.items.reduce(
                (acc,item) => acc + item.price * item.quantity,0
            )
        }

        //save cart
        await cart.save();

        //response full cart
        const populatedCart = await  await Cart.findById(cart._id).populate("items.productId")

        return res.status(200).send({
            success : true,
            message : "Product add in cart",
            cart : populatedCart
        })
        

    }catch(err){
        return res.status(500).send({
            success : false,
            message : err.message
        })
    }
}


export const updateQuantity = async(req,res) => {
    try{
        const userId = req.id;
        
        const {productId,type} = req.body;

        let cart = await Cart.findOne({userId});
        
        if(!cart){
            return res.status(404).send({
                success:false,
                message : "Cart not found"
            })
        }

        const item = cart.items.find(item => item.productId.toString() === productId);

        if(!item){
            return res.status(404).send({
                success:false,
                message : "Item not found"
            })
        }

        if(type === "increase"){
            item.quantity+=1
        }

        if(type === "decrease" && item.quantity > 1){
            item.quantity -= 1;
        }

        cart.totalPrice = cart.items.reduce((acc,item)=> acc + item.price * item.quantity,0)

        await cart.save();

        cart = await cart.populate("items.productId")

        return res.status(200).send({
            success : true,
            cart
        })

    }catch(err){
         return res.status(500).send({
            success : false,
            message : err.message
        })
    }
}


export const removeCart = async(req,res) => {
    try{
        const userId = req.id;

        const {productId} = req.body;

        let cart = await Cart.findOne({userId});

        if(!cart){
            return res.status(404).send({
                success:false,
                message : "Cart not found"
            })
        }

        cart.items = cart.items.filter(item => item.productId.toString() !== productId);

        cart.totalPrice = cart.items.reduce((acc,item) => acc + item.price * item.quantity,0);

        cart = await cart.populate("items.productId");

        await cart.save();

        return res.status(200).send({
            success : true,
            message : "cart product successfully remove",
            cart
        })



    }catch(err){
        return res.status(500).send({
            success : false,
            message : err.message
        })
    }
}