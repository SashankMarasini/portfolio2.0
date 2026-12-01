const { Schema, model } = require('mongoose');
module.exports = model('Project', new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tools: [String],
  art: String,      // generated illustration: corexa | charbird | iot
  img: String,      // or an image path in client/public
  dark: Boolean,
  github: String,
  live: String,
  order: { type: Number, default: 0 }
}, { timestamps: true }));
