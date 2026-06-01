const express = require("express");

const Razorpay = require("razorpay");

const cors = require("cors");

const crypto = require("crypto");



const app = express();

app.use(cors());

app.use(express.json());





const razorpay = new Razorpay({

  key_id: "rzp_test_SwMh3KNgoTZSlE",

  key_secret: "iYoJubgNacziWCdyuNTaqlLT", 

});







app.post("/create-order", async (req, res) => {

  try {

    const { amount } = req.body;



    const options = {

      amount: amount * 100,

      currency: "INR",

      receipt: "receipt_" + Date.now(),

    };



    const order = await razorpay.orders.create(options);



    res.json(order);

  } catch (error) {

    console.log(error);

    res.status(500).json({ error: "Order creation failed" });

  }

});







app.post("/verify-payment", (req, res) => {

  try {

    const {

      razorpay_order_id,

      razorpay_payment_id,

      razorpay_signature,

    } = req.body;



    const body = razorpay_order_id + "|" + razorpay_payment_id;



    const expectedSignature = crypto

      .createHmac("sha256", "iYoJubgNacziWCdyuNTaqlLT") 

      .update(body)

      .digest("hex");



    if (expectedSignature === razorpay_signature) {

      return res.json({ success: true });

    } else {

      return res.json({ success: false });

    }

  } catch (error) {

    console.log(error);

    res.status(500).json({ success: false });

  }

});







app.listen(3000, () => {

  console.log("🚀 Server running on port 3000");

});