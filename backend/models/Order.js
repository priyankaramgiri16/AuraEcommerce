const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerName: String,
    address: String,
    mobile: String,

    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product"
        },
        quantity: Number
      }
    ],

    total: Number
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Order", orderSchema);