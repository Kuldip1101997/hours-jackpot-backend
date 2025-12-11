const mongoose = require("mongoose");

const Wallet = mongoose.model("Wallet");

module.exports = {
    getUserById: async (req, res) => {
        try {
            let tic = await Wallet.find({ user: req?.user.id });
            res.status(200).json({ success: true, data: tic });
        } catch (err) {
            console.log(err);
            res.status(400).json({ success: false, duplicate: false });
        }
    },

    getAllUser: async (req, res) => {
        try {
            let tic = await Wallet.find();
            res.status(200).json({ success: true, data: tic });
        } catch (err) {
            console.log(err);
            res.status(400).json({ success: false, duplicate: false });
        }
    },
};