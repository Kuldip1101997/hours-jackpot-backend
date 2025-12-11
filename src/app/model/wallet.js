"use strict";

const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
    {
        amount: {
            type: Number
        },
        transaction_type: {
            type: String,
            enum: ['Credit', 'Debit']
        },
        user: {
            type: mongoose.Types.ObjectId,
            ref: "User",
        },
        description: {
            type: String,
        }
    }
);

walletSchema.set("toJSON", {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    },
});

module.exports = mongoose.model("Wallet", walletSchema);