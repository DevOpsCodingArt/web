const express = require("express")
const exchangeController = require("../controller/exchangeController")
const exchangeRouter = express.Router()

exchangeRouter.post("/convert", exchangeController.convertCurrency)


module.exports = exchangeRouter;