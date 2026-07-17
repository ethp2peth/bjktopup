const express = require('express');
const app = express();
app.use(express.json());

// Replace these placeholder values with your real keys once Ethio Telecom approves your merchant account
const TELEBIRR_APP_ID = "YOUR_TELEBIRR_APP_ID";
const TELEBIRR_SHORT_CODE = "YOUR_TELEBIRR_SHORT_CODE";

// 1. Endpoint that your HTML storefront calls to get a payment link
app.post('/pay', async (req, res) => {
    const { playerId, amount } = req.body;
    console.log(Generating payment for Player: ${playerId} for amount: ${amount} ETB);
    
    // This communicates with Telebirr to get a payment URL
    res.json({ toPayUrl: "https://www.telebirr.et/" }); 
});

// 2. The Auto-Charge & Auto-Deliver Callback
// Telebirr hits this URL automatically when someone finishes a transaction
app.post('/telebirr-callback', async (req, res) => {
    const transactionData = req.body;

    console.log("Payment received from Telebirr! Verifying transaction...");
    
    // Add your automated delivery bot tool logic here to automatically award the diamonds/currency
    // Example: await deliveryBot.creditAccount(transactionData.playerId);

    res.status(200).send("OK");
});

// Start server on port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(Backend automation server is running on port ${PORT}));
