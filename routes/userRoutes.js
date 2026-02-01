const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/user');
// const { userAuth } = require('../middleware/auth');
const { auth } = require('../middleware/auth');
const multer = require('multer');


const Package = require('../models/package');

// Home
router.get('/', async (req, res) => {
    const packages = await Package.find().limit(6);
    res.render('home', { user: req.session.user, packages });
});

// Login Page
router.get('/login', (req, res) => {
    res.render('login');
});

router.get("/logout", (req, res) => {
    req.session.user = null;      // remove user
    req.flash("success", "Logged out successfully!");
    res.redirect("/login");
});


// Signup Page
router.get('/signup', (req, res) => {
    res.render('signup');
});

// User Signup
// User Signup
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    await User.create({ name, email, password: hashed });

    req.flash("success", "Signup Successful! Please login.");
    res.redirect('/login');
});




// User Login
// User Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        req.flash("error", "User not found!");
        return res.redirect("/login");
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
        req.flash("error", "Incorrect password!");
        return res.redirect("/login");
    }

    req.session.user = user;
    req.flash("success", "Login Successful!");
    res.redirect('/');
});


// Logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

router.get('/contact', (req, res) => {
    res.render('contact');  // contact.ejs ya jo bhi view file hai
});




// Wallet Login UI
router.get('/wallet-login', (req, res) => {
    res.render('wallet-login');
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "public/uploads"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Show Profile
router.get("/profile", auth, (req, res) => {
    res.render("profile", { user: req.session.user });
});

// Show Edit Page
router.get("/profile/edit", auth, (req, res) => {
    res.render("editProfile", { user: req.session.user });
});

// Map Page
router.get("/map", (req, res) => {
    res.render("map");
});



// Save Updated Profile
router.post("/profile/edit", upload.single("avatar"), async (req, res) => {
    try {
        const userId = req.session.user._id;

        const updatedData = {
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            address: req.body.address
        };

        if (req.file) {
            updatedData.avatar = "/uploads/" + req.file.filename;
        }

        const updatedUser = await User.findByIdAndUpdate(userId, updatedData, { new: true });

        req.session.user = updatedUser; // ⭐ session update
        req.flash('success', 'Changes saved successfully!');
        res.redirect("/profile");

    } catch (err) {
        console.log(err);
        res.send("Error updating profile");
    }
});


module.exports = router;
