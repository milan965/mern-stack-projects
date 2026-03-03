import getDataUri from "../utils/dataUri.js";
import cloudinary from "../utils/cloudinary.js"
import { Product } from "../models/productModel.js";

export const addProduct = async (req, res) => {
  try {
    const { productName, productDesc, productPrice, category, brand } = req.body;
    const userId = req.user._id;

    if (!productName || !productDesc || !productPrice || !category || !brand) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    let productImages = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const fileUri = getDataUri(file);

        const result = await cloudinary.uploader.upload(fileUri, {
          folder: "products",
        });

        productImages.push({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    }

    const product = await Product.create({
      userId,
      productName,
      productDesc,
      productPrice,
      category,
      brand,
      productImages,
    });

    return res.status(201).send({
      success: true,
      message: "Product successfully created",
      product,
    });
  } catch (err) {
    return res.status(500).send({
      success: false,
      message: err.message,
    });
  }
};



export const getAllProduct = async(req,res) => {
    try{
        const products = await Product.find({});
        if(!products){
             return res.status(404).send({
                success:false,
                message : "No product available",
                products : []
            })
        }
        return res.status(200).send({
            success:true,
            products
        })
    }catch(err){
         return res.status(501).send({
            success:true,
            message : err.message
        })
    }
}

export const deleteProduct = async(req,res) => {
  try{
    const {productId} = req.params;
    const product = await Product.findById(productId);
    if(!product){
       return res.status(404).send({
            success:false,
            message : "product not found"
        })
    }
    //delete images in cloudinary
    if(product.productImages && product.productImages.length > 0){
        for(let img of product.productImages){
          const result = await cloudinary.uploader.destroy(img.public_id)
        }
    }

    //delete product in mongodb
    await Product.findByIdAndDelete(productId);
    return res.status(200).send({
        success:true,
        message : "product delete"
    })
  }catch(err){
     return res.status(501).send({
            success:true,
            message : err.message
      })
  }
}

export const upadteProduct = async(req,res)=>{
  try{
    const {productId} = req.params;
    const {productName,productDesc,productPrice,category,brand,existingImages} = req.body;

    const product = await Product.findById(productId);
    if(!product){
       return res.status(400).send({
            success:false,
            message : "Product not found"
      })
    }

    let updatedImages = [];
    //keep selected old images

    if(existingImages){
      const keepIds = JSON.parse(existingImages);
      updatedImages = product.productImages.filter((img)=>{
         keepIds.includes(img.public_id)
      });

      //delete only remove images
      const removedImages = product.productImages.filter((img)=>{
          !keepIds.includes(img.public_id)
      })

      for(let img of removedImages){
        await cloudinary.uploader.destroy(img.public_id)
      }
    }else{
      updatedImages = product.productImages;  //no upload of any images
    }


    //upload new images
    if(req.files && req.files.length > 0){
      for(let file of req.files){

        const fileUri = getDataUri(file);
        const result = await cloudinary.uploader.upload(fileUri,{
          folder : "products"
        })

        updatedImages.push({
          url : result.secure_url,
          public_id:result.public_id
        })

      }
    }

    //update product
    product.productName = productName || product.productName
    product.productDesc = productDesc || product.productDesc
    product.productPrice = productPrice || product.productPrice
    product.category = category || product.category
    product.brand = brand || product.brand
    product.productImages = updatedImages


    await product.save();

    return res.status(200).send({
          success:true,
          message : "product successdully update",
          product
    })


  }catch(err){
     return res.status(501).send({
            success:true,
            message : err.message
      })
  }
}