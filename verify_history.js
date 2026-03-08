const mongoose = require('mongoose');
const History = require('./server/models/History');
const { runCalculation } = require('./server/services/carbonCalculationEngine');
const dotenv = require('dotenv');

dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/eco_track_db';

async function verify() {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    // 1. Test Saving Record (Fuel)
    console.log('\n--- Testing Save Record (Fuel) ---');
    const fuelData = {
        fuelType: 'Diesel',
        quantity: 100,
        unit: 'liters',
        period: '2024-05',
        notes: 'Test fuel entry'
    };

    const fuelRecord = await History.create({
        moduleName: 'fuel',
        formData: fuelData
    });
    console.log('Fuel record saved to History:', fuelRecord._id);

    // 2. Test Fetching History
    console.log('\n--- Testing Fetch History (Fuel) ---');
    const history = await History.find({ moduleName: 'fuel' });
    console.log('Found fuel history records:', history.length);
    if (history.length > 0) {
        console.log('First record data:', JSON.stringify(history[0].formData));
    }

    // 3. Test Calculation Engine
    console.log('\n--- Testing Calculation Engine ---');
    try {
        const result = await runCalculation('2024-05');
        console.log('Calculation result for 2024-05:', JSON.stringify(result));
    } catch (err) {
        console.error('Calculation failed:', err.message);
    }

    // 4. Test Clearing History
    console.log('\n--- Testing Clear History (Fuel) ---');
    const deleteResult = await History.deleteMany({ moduleName: 'fuel' });
    console.log('Deleted fuel records:', deleteResult.deletedCount);

    const checkHistory = await History.find({ moduleName: 'fuel' });
    console.log('Fuel history after clear:', checkHistory.length);

    await mongoose.disconnect();
    console.log('\nVerification complete');
}

verify().catch(console.error);
