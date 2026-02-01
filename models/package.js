const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    name: String,
    rating: Number,   // 1 to 5
    comment: String,
    date: { type: Date, default: Date.now }
});

const packageSchema = new mongoose.Schema({
    name: String,
    location: String,
    price: Number,
    image: String,
    description: String,
    reviews: [reviewSchema]
});

module.exports = mongoose.model("Package", packageSchema);
