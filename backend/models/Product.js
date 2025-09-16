import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: [{ type: String }],
  category: { type: String, required: true },
  price: { type: Number, required: true },
  offerPrice: { type: Number },
  images: [{ type: String }],
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

export default Product;









// import mongoose from 'mongoose';

// const productSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   description: { type: String, required: true, unique: true },
//   price: { type: String, required: true },
//   offerPrice: { type: String, required: true },
//   image: { type: String, required: true },
//   category: { type: String, required: true },
//   inStock: { type: Object, default: {} },
// }, { timestamps: true });

// const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

// export default Product;





