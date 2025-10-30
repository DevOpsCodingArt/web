// const ENV = process.env.NODE_ENV || "production"
require("dotenv").config({
  // path: `.env.${ENV}`
})

// External Module 

const express = require("express")
const app = express()
const mongoose = require("mongoose")
const bodyParser = require("body-parser")
const cors = require("cors")


// Local Module 
const errorController = require("./controller/errorController")
const blogRouter = require("./Routes/blogRouter")
const MONGO_DB_URL = `mongodb+srv://root:root@zayansheikh.eg24g.mongodb.net/Blogging_web?retryWrites=true&w=majority&appName=ZayanSheikh`
// const MONGO_DB_URL = `mongodb+srv://${process.env.MONGO_DB_USERNAME}:${process.env.MONGO_DB_PASSWORD}@zayansheikh.eg24g.mongodb.net/?retryWrites=true&w=majority&appName=ZayanSheikh`


// Variable
const PORT = 3000

app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())
app.use(express.json())


app.use("/api", blogRouter)
app.use(errorController.get404)


mongoose.connect(MONGO_DB_URL).then(() => {

  app.listen(PORT, () => {
    console.log("Server is Running");

  })
})