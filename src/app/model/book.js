"use strict";

const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    ticket: {
      type: mongoose.Types.ObjectId,
      ref: "Ticket",
    },
    qty: {
      type: Number,
    },
    amount: {
      type: Number,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
    generatedDate: {
      type: Date,
    },
    payment_status: {
      type: String,
      default: 'Completed',
      enum: ['Pending', 'Completed']
    },
    active: {
      type: Boolean,
      default: true,
    },
    total: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);
cartSchema.set("toJSON", {
  getters: true,
  virtuals: false,
  transform: (doc, ret, options) => {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model("Book", cartSchema);
