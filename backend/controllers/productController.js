import Product from '../models/Product.js';
import { v2 as cloudinary } from 'cloudinary';

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'greencart_products' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
};

export const addProduct = async (req, res) => {
  try {
    const { name, description, category, price, offerPrice } = JSON.parse(req.body.productData);

    const uploadedImages = [];
    for (const file of req.files) {
      const imageUrl = await uploadToCloudinary(file.buffer);
      uploadedImages.push(imageUrl);
    }

    const product = new Product({
      name,
      description,
      category,
      price,
      offerPrice,
      images: uploadedImages,
    });

    await product.save();
    res.json({ success: true, message: 'Product added successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Something went wrong', error: error.message });
  }
};




//  Get Product : /api/product/list
export const productList = async (req, res) => {

  try {
    const products = await Product.find({})
    res.json({ success: true, products })
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message })
  }
}

//  Get single Product : /api/product/id
export const productById = async (req, res) => {
  try {
    const { id } = req.body
    const product = await Product.findById(id)
    res.json({ success: true, product })
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message })
  }
}

//  Change Product inStock : /api/product/stock
export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body
    await Product.findByIdAndUpdate(id, { inStock })
    res.json({ success: true, message: "Stock Updated" })

  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message })
  }
}

