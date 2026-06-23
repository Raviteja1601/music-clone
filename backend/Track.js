const mongoose = require('mongoose');

const TrackSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, required: true },
  audioUrl: { type: String, required: true },
  imageUrl: { type: String, required: true },
  isTrending: { type: Boolean, default: true }
});

module.exports = mongoose.model('Track', TrackSchema);