const main = require("../services/gemini_service")
const Conversation = require("../Models/converstionModel")

exports.newConversation = async (req, res, next) => {
  const { prompt, model } = req.body
  const content = await main({ prompt, model })
  const conversation = new Conversation({
    title: prompt,
    model: model,
    messages: [{ role: "user", content: prompt }, { role: "assistant", content: content }]
  })
  await conversation.save()
  res.json(conversation)
}

exports.newMessage = async (req, res, next) => {
  const { id } = req.params
  const { prompt } = req.body
  const conversation = await Conversation.findById(id)
  if (!id) {
    res.status(404).json({ message: "Conversation Not Found" })
    console.log("GRanted id");

  }
  const content = await main(prompt, conversation.model, conversation.messages)
  console.log(conversation.model, conversation.message);

  conversation.messages.push({ role: "user", content: prompt })
  conversation.messages.push({ role: "assistant", content: content })
  await conversation.save()
  res.json(conversation)
}