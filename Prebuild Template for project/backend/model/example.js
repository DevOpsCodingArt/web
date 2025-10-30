const { default: mongoose } = require("mongoose");

const exampleSchema = new mongoose.Schema({
  withFields: { type: String, required: true },
  noField: String,
  relatedModel: {
    type: mongoose.Schema.type.ObjectId,
    ref: user
  }
})