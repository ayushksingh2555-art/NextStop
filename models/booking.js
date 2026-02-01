const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    packageId: mongoose.Schema.Types.ObjectId,
    name: String,
    email: String,
    phone: String,
    persons: Number,
    date: String,
    status: { type: String, default: "Pending" }
});

module.exports = mongoose.model('Booking', bookingSchema);
