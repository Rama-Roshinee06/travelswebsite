const mongoose = require('mongoose');

const babyProfileSchema = new mongoose.Schema({
    name: { type: String, required: true },
    parentName: { type: String, required: true },
    birthDate: { type: Date, required: true },
    location: { type: String },
    gender: { type: String, enum: ['Boy', 'Girl', 'Other'] },
    isFirstChild: { type: Boolean, default: true },
    preferredLanguage: { type: String, default: 'en' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BabyProfile', babyProfileSchema);
