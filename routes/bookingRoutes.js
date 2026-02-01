const express = require('express');
const router = express.Router();
const Booking = require('../models/booking');
const { userAuth } = require('../middleware/auth');
const Package = require('../models/package');

// Book Now Page
router.get('/:id', async (req, res) => {
    const pkg = await Package.findById(req.params.id);
    res.render('booking', { pkg });
});

// Post Booking
router.post('/:id', async (req, res) => {

    await Booking.create({
        userId: req.session.user._id,
        packageId: req.params.id,
        ...req.body
    });

    req.flash("success", "Booking Successful!");
    res.redirect("/packages");
});


module.exports = router;
