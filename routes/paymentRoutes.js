const express = require("express");
const Razorpay = require("razorpay");
const router = express.Router();

const razorInstance = new Razorpay({
    key_id:"RiJAKHF5B7DGnw",
    key_secret:"tXyXXoLva0liwmLwXoZheOIl"
});

router.post("/create-order", async (req, res) => {
    try {
    

        const { packageName, amount } = req.body;

        if (!amount) {
            return res.json({ error: "Amount missing!" });
        }

        const order = await razorInstance.orders.create({
            amount: amount * 100,
            currency: "INR",
            receipt: "receipt#1"
        });

        res.render("payment", {
            key_id:"rzp_test_1DP5mmOlF5G5ag",
            order_id: order.id,
            amount: amount * 100,
            packageName
        });

    } catch (err) {
        console.error("create-order error:", err);
        res.json({ error: "Failed to create order" });
    }
});

router.get("/payment-success", (req, res) => {
    res.send(`<h1>Payment Successful!</h1>
              <p>Payment ID: ${req.query.payment_id}</p>`);
});



module.exports = router;
