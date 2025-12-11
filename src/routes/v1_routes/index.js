"use strict";
const router = require("express").Router();
const user = require("../../app/controller/user");
const booking = require("../../app/controller/booking");
const isAuthenticated = require("../../middlewares/isAuthenticated");
const content = require("../../app/controller/content");
const notification = require("../../app/controller/notification");
const donation = require("../../app/controller/donation");
const { upload } = require("./../../app/services/fileUpload");
const payment = require("../../app/controller/payment");
const history = require("../../app/controller/history");
const wallet = require("../../app/controller/wallet");

router.post("/auth/signin", user.login);
router.post("/auth/signup", user.signUp);
router.post("/auth/otp/sendotp", user.sendotp);
router.post("/auth/forgottpassword", user.forgotPassword);

router.post(
  "/auth/changepassword",
  isAuthenticated(["USER", "ADMIN"]),
  user.changePasswordProfile
);

// router.post("/auth/profile", isAuthenticated(["USER", "ADMIN"]), user.getProfile);
router.post(
  "/auth/profile",
  isAuthenticated(["USER", "ADMIN"]),
  user.updateUser
);
router.get(
  "/auth/profile",
  isAuthenticated(["USER", "ADMIN"]),
  user.getProfile
);

router.get("/auth/getUser", isAuthenticated(["USER", "ADMIN"]), user.getUser);
router.post("/auth/updateUserWallet", isAuthenticated(["USER", "ADMIN"]), user.updateUserWallet);
router.post("/auth/updateUserWalletInc", isAuthenticated(["USER", "ADMIN"]), user.updateUserWalletInc);

router.post(
  "/user/fileupload",
  isAuthenticated(["USER", "ADMIN"]),
  upload.single("file"),
  user.fileUpload
);


router.post(
  "/user/support",
  donation.supportMail
);

//booking

router.post(
  "/booking/create",
  isAuthenticated(["USER", "ADMIN"]),
  booking.create
);
router.post(
  "/booking/update",
  isAuthenticated(["USER", "ADMIN"]),
  booking.update
);
router.get(
  "/booking/create",
  isAuthenticated(["USER", "ADMIN"]),
  booking.getBook
);

router.get(
  "/booking/allBooking",
  isAuthenticated(["USER", "ADMIN"]),
  booking.getAllBook
);

router.get(
  "/booking/allBookingbyId/:ticket",
  isAuthenticated(["USER", "ADMIN"]),
  booking.getAllBookByID
);

router.post(
  "/booking/choosewinner",
  isAuthenticated(["USER", "ADMIN"]),
  booking.chooseWinner
);

// cart

router.post(
  "/cart/create",
  isAuthenticated(["USER", "ADMIN"]),
  booking.createCart
);
router.get(
  "/cart/create",
  isAuthenticated(["USER", "ADMIN"]),
  booking.getCartByUser
);

router.delete(
  "/cart/deletetickets",
  isAuthenticated(["USER", "ADMIN"]),
  booking.deleteCartItem
);

// Content

router.post(
  "/content/create",
  isAuthenticated(["USER", "ADMIN"]),
  content.create
);

router.post(
  "/terms/create",
  isAuthenticated(["USER", "ADMIN"]),
  content.createterms
);
router.get("/content/create", content.getContent);

//whatsapp
router.post(
  "/whatsapp/create",
  isAuthenticated(["ADMIN"]),
  content.createWhatsapp
);
router.get(
  "/whatsapp/create",
  isAuthenticated(["ADMIN", "USER"]),
  content.getWapp
);

//Notification

router.post(
  "/notification/create",
  isAuthenticated(["USER", "ADMIN"]),
  notification.create
);
router.get(
  "/notification/create",
  isAuthenticated(["USER", "ADMIN"]),
  notification.getNoti
);

// Donation
router.post("/tickets/create", isAuthenticated(["ADMIN"]), donation.create);
router.get(
  "/tickets/create",
  isAuthenticated(["USER", "ADMIN"]),
  donation.getTicket
);

router.post(
  "/tickets/addremovefav",
  isAuthenticated(["USER", "ADMIN"]),
  donation.addRemoveFav
);
router.get(
  "/tickets/getalltickets",
  isAuthenticated(["USER", "ADMIN"]),
  donation.getTicket
);
router.get(
  "/tickets/getlatest",
  isAuthenticated(["USER", "ADMIN"]),
  donation.getLatest
);
router.get(
  "/tickets/getUpcomming",
  isAuthenticated(["USER", "ADMIN"]),
  donation.getUpcomming
);

router.get(
  "/tickets/getTopTranding",
  isAuthenticated(["USER", "ADMIN"]),
  donation.getTopTranding
);

router.get("/pushnotification", donation.pushnoti);
router.post(
  "/payment/intent",
  isAuthenticated(["USER", "ADMIN"]),
  payment.paymentIntent
);

router.get(
  "/tickets/getWinnersbyId/:tic_id",
  isAuthenticated(["USER", "ADMIN"]),
  booking.getWinnersbyId
);

router.get("/getHistory", isAuthenticated(["USER", "ADMIN"]), history.getHistory);

router.post("/chooseWinner", isAuthenticated(["USER", "ADMIN"]), donation.chooseWinner);

router.get("/getChooseWinnerById/:id", isAuthenticated(["USER", "ADMIN"]), donation.getChooseWinnerById);

// wallet
router.get("/getUserById", isAuthenticated(["USER", "ADMIN"]), wallet.getUserById);
router.get("/getAllUser", isAuthenticated(["USER", "ADMIN"]), wallet.getAllUser);

// router.post(
//   "/payment/paypal",
//   // isAuthenticated(["USER", "ADMIN"]),
//   payment.paypalPaymentCreate
// );

module.exports = router;
