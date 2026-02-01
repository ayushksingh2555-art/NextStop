const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const expressLayouts = require('express-ejs-layouts');
const flash = require("connect-flash");

require('dotenv').config();

// Routes
const userRoutes = require('./routes/userRoutes');
// const adminRoutes = require('./routes/adminRoutes');
const packageRoutes = require('./routes/packageRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const paymentRoute = require("./routes/paymentRoutes");

const fs = require("fs");

// Auto-create uploads folder
const uploadPath = path.join(__dirname, "public/uploads");

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}


// DB Connection
require('./config/db');

// Body parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session
app.use(session({
    secret: "supersecretkey",
    saveUninitialized: false,
    resave: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

// Session ke baad add karein
app.use(flash());

// Global Flash Variables
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

// Static Files
app.use(express.static(path.join(__dirname, 'public')));


// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layouts/main");
app.use("/uploads", express.static("public/uploads"));


app.use((req, res, next) => {
    res.locals.user = req.session.user;
    next();
});

// Routes
app.use('/', userRoutes);
app.use('/packages', packageRoutes);
app.use('/booking', bookingRoutes);
app.use("/", paymentRoute);

// app.use('/admin', adminRoutes);
// app.use('/feedback', feedbackRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
