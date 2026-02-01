const express = require('express');
const router = express.Router();
const Package = require('../models/package');

// All Packages
router.get('/', async (req, res) => {
    const packages = await Package.find();
    res.render('packages', { packages });
});


// Package Details
router.get('/:id', async (req, res) => {
    const pkg = await Package.findById(req.params.id);
    res.render('package-details', { pkg });
});

router.post("/:id/review", async (req, res) => {
    const { name, rating, comment } = req.body;

    const pkg = await Package.findById(req.params.id);

    pkg.reviews.push({
        name,
        rating,
        comment
    });

    await pkg.save();

    req.flash('success', 'Review submitted successfully! ⭐');
    res.redirect(`/packages/${pkg._id}`);
    
});

module.exports = router;
