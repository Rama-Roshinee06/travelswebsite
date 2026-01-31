const Vaccination = require('../models/Vaccination');

exports.getVaccineSchedule = async (req, res) => {
    try {
        const { babyId } = req.params;
        const vaccines = await Vaccination.find({ babyId }).sort('dueDate');
        res.json(vaccines);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateVaccineStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, completionDate } = req.body;
        const vaccine = await Vaccination.findByIdAndUpdate(id, {
            status,
            completionDate: status === 'Completed' ? (completionDate || new Date()) : null
        }, { new: true });
        res.json(vaccine);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.predictRisk = async (req, res) => {
    try {
        const { babyId } = req.params;
        // Mocking Risk Score based on missing vaccines or growth delays
        const vaccines = await Vaccination.find({ babyId, status: 'Pending', dueDate: { $lt: new Date() } });

        let riskScore = 0;
        let reasons = [];

        if (vaccines.length > 2) {
            riskScore += 0.6;
            reasons.push('Multiple overdue vaccinations');
        } else if (vaccines.length > 0) {
            riskScore += 0.2;
            reasons.push('Overdue vaccination');
        }

        // Logic for risk assessment
        const status = riskScore > 0.5 ? 'At Risk' : (riskScore > 0 ? 'Monitor' : 'Normal');

        res.json({
            babyId,
            riskScore,
            status,
            reasons
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
