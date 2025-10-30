const ENV = process.env.NODE_ENV || "production"
require("dotenv").config({
  path: `.env.${ENV}`
})

// External Module 
const express = require("express")
const bodyPaser = require("body-parser")
const mongoose = require("mongoose")
const exampleRouter = require("./routes/exampleRouter")
const errorController = require("./controller/errorController")

// Local Module 

MongoDB_URL = `mongodb+srv://${process.env.MongoDB_Username}:${process.env.MongoDB_Password}@zayansheikh.eg24g.mongodb.net/?retryWrites=true&w=majority&appName=ZayanSheikh`



const app = express()
app.use(bodyPaser.urlencoded({ extended: true }))
app.use(express.json())


app.use(exampleRouter)
app.use(errorController.get404)

const PORT = process.env.PORT || 3000

mongoose.connect(MongoDB_URL).then(() => {
  app.listen(PORT, () => {
    console.log("Server is Running");

  })
})