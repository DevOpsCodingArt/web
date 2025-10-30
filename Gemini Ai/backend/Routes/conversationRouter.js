const express = require("express")
const { newConversation, newMessage } = require("../controller/conversationController")

const conversationRouter = express.Router()


conversationRouter.post("/conversation", newConversation)
conversationRouter.put("/conversation/:id", newMessage)

module.exports = conversationRouter