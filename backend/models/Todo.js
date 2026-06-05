const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
  description: { type: String, trim: true, default: '' },
  status: { type: String, enum: ['en cours', 'completee'], default: 'en cours' },
}, { timestamps: true });

module.exports = mongoose.model('Todo', TodoSchema);
