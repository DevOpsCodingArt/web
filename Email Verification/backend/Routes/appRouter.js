const express = require("express");
const { sendVerificationOTP } = require("../Controller/appController");

const appRouter = express.Router();
console.log("App Router Loaded");

// Example route
appRouter.post("/otp", sendVerificationOTP);

module.exports = appRouter;
