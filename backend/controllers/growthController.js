const GrowthRecord = require('../models/GrowthRecord');

// Simple Linear Regression for prediction
// y = mx + c
const predictGrowth = (data) => {
    if (data.length < 2) return null;

    const n = data.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;

    data.forEach(point => {
        sumX += point.x;
        sumY += point.y;
        sumXY += point.x * point.y;
        sumXX += point.x * point.x;
    });

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    return { slope, intercept };
};

// Moving Average for smoothing
const calculateMovingAverage = (data, windowSize = 3) => {
    const result = [];
    for (let i = 0; i < data.length; i++) {
        let sum = 0;
        let count = 0;
        for (let j = Math.max(0, i - windowSize + 1); j <= i; j++) {
            sum += data[j].weight;
            count++;
        }
        result.push({
            timestamp: data[i].timestamp,
            originalWeight: data[i].weight,
            smoothedWeight: sum / count
        });
    }
    return result;
};

exports.addGrowthRecord = async (req, res) => {
    try {
        const record = new GrowthRecord(req.body);
        await record.save();
        res.status(201).json(record);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getGrowthTrends = async (req, res) => {
    try {
        const { babyId } = req.params;
        const records = await GrowthRecord.find({ babyId }).sort('timestamp');

        if (records.length === 0) return res.json({ trends: [], prediction: null });

        const smoothedData = calculateMovingAverage(records);

        const weightData = records.map((r, i) => ({ x: i, y: r.weight }));
        const heightData = records.map((r, i) => ({ x: i, y: r.height }));

        const weightPred = predictGrowth(weightData);
        const heightPred = predictGrowth(heightData);

        res.json({
            records,
            smoothedData,
            predictions: {
                weight: weightPred,
                height: heightPred,
                nextWeight: weightPred ? weightPred.slope * records.length + weightPred.intercept : null,
                nextHeight: heightPred ? heightPred.slope * records.length + heightPred.intercept : null
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
