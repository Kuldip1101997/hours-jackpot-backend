const mongoose = require("mongoose");

const Ticket = mongoose.model("Ticket");
const Book = mongoose.model("Book");
// const { push } = require("../services/firebaseNotification");
const { supportmail } = require("../services/mailNotification");
const User = mongoose.model("User");

module.exports = {
  create: async (req, res) => {
    try {
      let payload = req?.body;
      // console.log(payload);
      if (payload.id) {
        const updatedData = await Ticket.findByIdAndUpdate(
          payload.id,
          payload,
          { new: true, upsert: true }
        );
        // await push("Donation Updated", updatedData);

        return res.status(200).json({
          success: true,
          data: updatedData,
          message: "Ticket updated",
        });
      } else {
        let tic = new Ticket(payload);
        let t = await tic.save();
        // await push("New Donation Created", tic);
        res.status(200).json({ success: true, data: t });
      }
    } catch (err) {
      console.log(err);
      res.status(400).json({ success: false, duplicate: false });
    }
  },

  getTicket: async (req, res) => {
    try {
      let tic = await Ticket.find();
      res.status(200).json({ success: true, data: tic });
    } catch (err) {
      console.log(err);
      res.status(400).json({ success: false, duplicate: false });
    }
  },

  supportMail: async (req, res) => {
    try {
      await supportmail(req.body)
      res.status(200).json({ success: true, message: 'Sent email successfully to the support team' });
    } catch (err) {
      console.log(err);
      res.status(400).json({ success: false, duplicate: false });
    }
  },


  addRemoveFav: async (req, res) => {
    try {
      let payload = req.body;
      console.log(payload);
      let favdata = {};
      const t = await Ticket.findById(payload.ticket_id);
      let message = "Added to favorite";
      if (t?.fav?.includes(req.user._id)) {
        favdata = { $pull: { fav: req.user._id } };
        message = "Removed to favorite";
      } else {
        favdata = { $push: { fav: req.user._id } };
      }
      const updatedData = await Ticket.findByIdAndUpdate(
        payload.ticket_id,
        favdata,
        {
          new: true,
          upsert: true,
        }
      );

      res.status(200).json({
        success: true,
        data: updatedData,
        message,
      });
    } catch (err) {
      console.log(err);
      res.status(400).json({ success: false, duplicate: false });
    }
  },

  getUpcomming: async (req, res) => {
    try {
      // let user = await User.findById(req.user._id);
      // console.log(user.currency);
      let cond = { $gte: new Date().getTime() };
      let tic = await Ticket.find({
        end_date: cond,
        // currency: user.currency,
      }).sort({ start_date: 1 });
      let data = [];

      if (tic.length > 0) {
        const resultArray = await Promise.all(
          tic.map(async (item) => {
            let book = await Book.find({ ticket: item._id });
            let total = book.reduce(
              (accumulator, items) => accumulator + Number(items.qty),
              0
            );

            data.push({ soldTickets: total, ...item._doc });
            return { item, total };

          })
        );
        newTop = data.sort((a, b) => {
          return a.end_date - b.end_date;
        });
        res.status(200).json({ success: true, data });
        // tic.map(async (item, i) => {
        //   let book = await Book.find({ ticket: item._id });
        //   let total = book.reduce(
        //     (accumulator, items) => accumulator + Number(items.qty),
        //     0
        //   );
        //   // item.soldTickets = total;
        //   // console.log(item.title);
        //   data.push({ soldTickets: total, ...item._doc });

        //   // data.push(item);
        //   if (tic.length === i + 1) {
        //     console.log(tic.length, i + 1);
        //     res.status(200).json({ success: true, length: tic.length, data });
        //   }
        // });

        //  res.status(200).json({ success: true, data });
      } else {
        res.status(200).json({ success: true, data: tic });
      }
    } catch (err) {
      console.log(err);
      res.status(400).json({ success: false, duplicate: false });
    }
  },

  getLatest: async (req, res) => {
    try {
      // let user = await User.findById(req.user._id);

      let cond = { $gte: new Date().getTime() };
      let tic = await Ticket.find({
        end_date: cond,
        // currency: user.currency,
      }).sort({ selling: -1 });
      console.log(tic)
      return res.status(200).json({ success: true, data: tic });
      let data = [];
      if (tic.length > 0) {
        const resultArray = await Promise.all(
          tic.map(async (item) => {
            let book = await Book.find({ ticket: item._id });
            let total = book.reduce(
              (accumulator, items) => accumulator + Number(items.qty),
              0
            );

            // data.push({ soldTickets: total, ...item._doc });
            return { item, total };
          })
        );
        newTop = data.sort((a, b) => {
          return a.createdAt - b.createdAt;
        });
        res.status(200).json({ success: true, data: newTop });
        // tic.map(async (item, i) => {
        //   let book = await Book.find({ ticket: item._id });
        //   let total = book.reduce(
        //     (accumulator, items) => accumulator + Number(items.qty),
        //     0
        //   );
        //   data.push({ soldTickets: total, ...item._doc });
        //   if (tic.length === i + 1) {
        //     res.status(200).json({ success: true, data });
        //   }
        // });
      } else {
        res.status(200).json({ success: true, data: tic });
      }
    } catch (err) {
      console.log(err);
      res.status(400).json({ success: false, duplicate: false });
    }
  },

  getTopTranding: async (req, res) => {
    try {
      // let user = await User.findById(req.user._id);
      let d = new Date();

      // let cond = { $gte: d };
      let cond = { $gte: new Date().getTime() };
      const event = await Ticket.find({
        // start_date: cond,
        end_date: cond,
        // currency: user.currency,
      });
      let top = [];
      let newTop = [];

      if (event.length === 0) {
        return res.status(200).json({ status: true, data: [] });
      }
      const resultArray = await Promise.all(
        event.map(async (e, i) => {
          let soldTickets = 0;
          const tick = await Book.find({
            ticket: e._id,
          });
          tick.map((f, v) => {
            soldTickets = soldTickets + Number(f.qty);
          });
          top.push({
            ...e._doc,
            soldTickets,
          });
          if (event.length === i + 1) {
          }
        })
      );
      newTop = top
        .sort((a, b) => {
          return b.soldTickets - a.soldTickets;
        })
        .slice(0, 3);
      return res.status(200).json({ status: true, data: newTop });
    } catch (error) {
      return res.status(400).json({ status: false, error });
    }
  },

  pushnoti: async (req, res) => {
    // await push("Welcome", { title: "ne test" });
    return res.status(200).json({ status: true, message: "Notification Sent" });
  },

  // getWinners: async (req, res) => {
  //   try {
  //     let d = new Date();

  //     let cond = { $gte: new Date().getTime() };
  //     const event = await Ticket.find({
  //       end_date: cond,
  //     });
  //     let top = [];
  //     let newTop = [];

  //     if (event.length === 0) {
  //       return res.status(200).json({ status: true, data: [] });
  //     }
  //     const resultArray = await Promise.all(
  //       event.map(async (e, i) => {
  //         let soldTickets = 0;
  //         const tick = await Book.find({
  //           ticket: e._id,
  //         });
  //         tick.map((f, v) => {
  //           soldTickets = soldTickets + Number(f.qty);
  //         });
  //         top.push({
  //           ...e._doc,
  //           soldTickets,
  //         });
  //         if (event.length === i + 1) {
  //         }
  //       })
  //     );
  //     newTop = top
  //       .sort((a, b) => {
  //         return b.soldTickets - a.soldTickets;
  //       })
  //       .slice(0, 3);
  //     return res.status(200).json({ status: true, data: newTop });
  //   } catch (error) {
  //     return res.status(400).json({ status: false, error });
  //   }
  // },

  chooseWinner: async (req, res) => {
    try {
      let payload = req?.body;
      console.log(payload, 'dd')
      const ticket = await Ticket.findById(payload.id);

      const book = await Book.find({ ticket: payload.id, payment_status: 'Completed', createdAt: { $gte: new Date(ticket.answer).getTime() } }).sort({ 'createdAt': 1 }).limit(5)
      const winner = book.map(f => f._id)
      ticket.winnerUser = winner
      await ticket.save()
      res.status(200).json({ success: true, data: ticket });
    } catch (err) {
      console.log(err);
      res.status(400).json({ success: false, duplicate: false });
    }
  },

  getChooseWinnerById: async (req, res) => {
    console.log('aaaa', req.params.id)
    try {
      const tickets = await Ticket.findById(req.params.id).populate({
        path: "winnerUser",
        populate: 'user',
      });
      console.log('dddddd', tickets)
      res.status(200).json({ success: true, data: tickets });
    } catch (err) {
      console.log(err);
      res.status(400).json({ success: false, duplicate: false });
    }
  }

};
