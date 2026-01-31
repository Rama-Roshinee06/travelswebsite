const express = require('express');
const router = express.Router();
const growthController = require('../controllers/growthController');
const vaccineController = require('../controllers/vaccineController');
const BabyProfile = require('../models/BabyProfile');
const Vaccination = require('../models/Vaccination');

// Baby Profile
router.post('/', async (req, res) => {
    try {
        const baby = new BabyProfile(req.body);
        await baby.save();

        // Auto-generate some vaccines for the demo based on birthDate
        const birthDate = new Date(baby.birthDate);
        const defaultVaccines = [
            { name: 'BCG', months: 0 },
            { name: 'Hepatitis B1', months: 0 },
            { name: 'OPV 1', months: 1.5 },
            { name: 'DPT 1', months: 1.5 },
            { name: 'Hepatitis B2', months: 1.5 },
            { name: 'OPV 2', months: 2.5 },
            { name: 'DPT 2', months: 2.5 },
            { name: 'OPV 3', months: 3.5 },
            { name: 'DPT 3', months: 3.5 }
        ];

        const vaccineDocs = defaultVaccines.map(v => ({
            babyId: baby._id,
            vaccineName: v.name,
            dueDate: new Date(birthDate.getTime() + v.months * 30 * 24 * 60 * 60 * 1000),
            status: 'Pending'
        }));

        await Vaccination.insertMany(vaccineDocs);

        res.status(201).json(baby);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const baby = await BabyProfile.findById(req.params.id);
        res.json(baby);
    } catch (error) {
        res.status(404).json({ error: 'Baby not found' });
    }
});

// Growth
router.post('/growth', growthController.addGrowthRecord);
router.get('/:babyId/growth-trends', growthController.getGrowthTrends);

// Vaccines
router.get('/:babyId/vaccine-schedule', vaccineController.getVaccineSchedule);
router.patch('/vaccine/:id', vaccineController.updateVaccineStatus);
router.get('/:babyId/predict-risk', vaccineController.predictRisk);

module.exports = router;
