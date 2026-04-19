const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  shortId: { type: String, required: true, unique: true },
    originalUrl: { type: String, required: true },
    totalClicks: { type: Number, default: 0 },
    visitHistory: [
      {
        timestamp: { type: Date, default: Date.now },
      },
    ],
},
 { timestamps: true }
);

const Url = mongoose.model('Url', urlSchema);

module.exports = Url;