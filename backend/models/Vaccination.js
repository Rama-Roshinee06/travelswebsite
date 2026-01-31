const mongoose = require('mongoose');

const vaccinationSchema = new mongoose.Schema({
    babyId: { type: mongoose.Schema.Types.ObjectId, ref: 'BabyProfile', required: true },
    vaccineName: { type: String, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
    completionDate: { type: Date },
    reminderSent: { type: Boolean, default: false }
});

module.exports = mongoose.model('Vaccination', vaccinationSchema);
