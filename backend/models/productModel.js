const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const productSchema = new Schema(
	{
		name: {
			type: String,
			required: true,
		},
		price: {
			type: Number,
			required: true,
		},
		image: {
			type: String,
			required: true,
		},
		category: {
			type: String,
		    required: true,
	 },
		description: { 
			type: String, 
			required: true 
		},
		rating: { 
			type: Number, 
			default: 0
		},
	    reviews: { 
			type: Number, 
			default:0
		},
	
   },
   {
	timestamps: true // createdAt, updatedAt
	});
	productSchema.set('toJSON', {
    transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

const Product = mongoose.model("Product", productSchema); 

module.exports = Product;



 