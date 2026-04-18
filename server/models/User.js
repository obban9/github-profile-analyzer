const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    profileData: {
      type: Object,
      default: {},
    },
    repos: {
      type: Array,
      default: [],
    },
    languages: {
      type: Object,
      default: {},
    },
    score: {
      type: Number,
      default: 0,
    },
    lastFetched: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
