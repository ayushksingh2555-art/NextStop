const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
            
    address: { type: String, default: "" },
    avatar: { type: String, default: "" } // Profile photo
});

module.exports = mongoose.model('User', userSchema);
