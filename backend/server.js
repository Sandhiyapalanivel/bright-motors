const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// Test route
app.get("/", (req, res) => {
    res.send("Bright Motors Backend is running!");
});


// Inventory data
app.get("/api/inventory", (req, res) => {

    const inventory = [
        {
            sku: "PAD-X200",
            description: "Brake Pad 200mm",
            rop: 500,
            qty: 380
        },
        {
            sku: "PAD-X250",
            description: "Brake Pad 250mm",
            rop: 400,
            qty: 420
        },
        {
            sku: "PAD-X300",
            description: "Brake Pad 300mm",
            rop: 600,
            qty: 450
        },
        {
            sku: "PAD-X350",
            description: "Brake Pad 350mm",
            rop: 300,
            qty: 280
        },
        {
            sku: "PAD-X400",
            description: "Brake Pad 400mm",
            rop: 800,
            qty: 900
        }
    ];

    res.json(inventory);
});


// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});