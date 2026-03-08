const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./server/models/User');

dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/eco_track_db';

mongoose.connect(uri)
    .then(async () => {
        console.log('MongoDB Connected for Cleanup');

        try {
            // Delete users where email is missing
            const result = await User.deleteMany({ email: { $exists: false } });
            console.log(`Deleted ${result.deletedCount} users without email.`);

            process.exit(0);
        } catch (err) {
            console.error('Error cleaning users:', err);
            process.exit(1);
        }
    })
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        process.exit(1);
    });
