const { Schema, model } = require('mongoose');
module.exports = model('Message', new Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 150 },
  organization: { type: String, maxlength: 150 },
  message: { type: String, required: true, maxlength: 3000 },
  emailed: { type: Boolean, default: false }
}, { timestamps: true }));
