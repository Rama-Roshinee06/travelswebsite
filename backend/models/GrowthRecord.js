const mongoose = require('mongoose');

const growthRecordSchema = new mongoose.Schema({
    babyId: { type: mongoose.Schema.Types.ObjectId, ref: 'BabyProfile', required: true },
    weight: { type: Number, required: true }, // in kg
    height: { type: Number, required: true }, // in cm
    ageInDays: { type: Number, required: true },
    notes: { type: String },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('GrowthRecord', growthRecordSchema);
