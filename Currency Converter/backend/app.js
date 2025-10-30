const ENV = process.env.NODE_ENV || "production"
require("dotenv").config({
  path: `.env.${ENV}`
})

// External Module 
const express = require("express")
const bodyPaser = require("body-parser")
const exchangeRouter = require("./routes/exchangeRouter")
const errorController = require("./controller/errorController")
const exchangeRateService = require("./service/exchangeRateService")
const cors = require("cors")

// Local Module 




const app = express()
app.use(cors)
app.use(bodyPaser.urlencoded({ extended: true }))
app.use(express.json())


app.use("/api", exchangeRouter)
// app.use(errorController.get404)






const PORT = process.env.PORT || 3000

const init = async (params) => {
  await exchangeRateService.getRates()
  app.listen(PORT, () => {

    console.log("Server is Running");


  })
}

init();