const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./server/models/User');

dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/eco_track_db';
console.log('Connecting to:', uri);

mongoose.connect(uri)
    .then(async () => {
        console.log('MongoDB Connected');

        try {
            const adminEmail = 'admin@ecotrack.com';
            const admin = await User.findOne({ email: adminEmail });

            if (admin) {
                console.log('Admin user already exists');
            } else {
                await User.create({
                    email: adminEmail,
                    password: 'admin123',
                    role: 'admin'
                });
                console.log('Admin user created successfully (admin@ecotrack.com)');
            }
            process.exit(0);
        } catch (err) {
            console.error('Error seeding user:', err);
            process.exit(1);
        }
    })
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        process.exit(1);
    });
