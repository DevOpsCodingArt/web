require("dotenv").config({
  // path:
})
// Core Module 

// External Module 
const express = require("express")
const mongoose = require("mongoose")
const conversationRouter = require("./Routes/conversationRouter")
const { get404 } = require("./controller/errorController")
// local Module 

// variables
const app = express()
const PORT = process.env.PORT_NO || 3000
const MONGO_DB_URL = `mongodb+srv://${process.env.MONGO_DB_USERNAME}:${process.env.MONGO_DB_PASSWORD}@zayansheikh.eg24g.mongodb.net/Gemini?retryWrites=true&w=majority&appName=ZayanSheikh`

app.use(express.json())
app.use(conversationRouter)
app.use(get404)

mongoose.connect(MONGO_DB_URL).then(() => {

  app.listen(PORT, () => console.log("Server is Running")
  )

})