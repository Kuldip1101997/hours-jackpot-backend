const mongoose = require("mongoose");

const Book = mongoose.model("Book");

module.exports = {
    getHistory: async (req, res) => {
        try {
            let tics = await Book.find({
                user: req.user._id,
                active: true,
            }).populate({
                path: "ticket",
                match: { end_date: { $gte: new Date().getTime() } },
            });
            console.log('aaaaa', tics)
            const tic = tics.filter((f) => f?.ticket !== null);
            return res.status(200).json({ success: true, data: tic });
        } catch (err) {
            console.log(err);
            res.status(400).json({ success: false, duplicate: false });
        }
    },
}