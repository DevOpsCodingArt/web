const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({ apiKey: process.env.Gemini_Api_Key });


const SYSTEM_PROMPT = {
  role: "system",
  content: "Behave like a programming teacher and your answers should be simple and small"
}

const createMessagesString = (messages) => {
  return messages.map((message) => { `${message.role}:${message.contents}` }).join("/n")
}



async function main({ prompt, model = "gemini-2.0-flash", messages = [] }) {
  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
  });
  console.log(response.text);
  return response.text
}
const finalPrompt = createMessagesString([SYSTEM_PROMPT, ...messages, newPrompt])
module.exports = main