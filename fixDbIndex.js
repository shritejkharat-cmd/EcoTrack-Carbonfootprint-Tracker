const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./server/models/User');

dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/eco_track_db';

mongoose.connect(uri)
    .then(async () => {
        console.log('MongoDB Connected for Index Fix');

        try {
            // Drop the problematic username index if it exists
            // Trying to remove any index that involves 'username'
            const indexes = await User.collection.indexes();
            const usernameIndex = indexes.find(idx => idx.key.username);

            if (usernameIndex) {
                console.log(`Found index involving username: ${usernameIndex.name}`);
                await User.collection.dropIndex(usernameIndex.name);
                console.log('Dropped username index successfully.');
            } else {
                console.log('No username index found.');
            }

            process.exit(0);
        } catch (err) {
            // If index not found, ignore error
            if (err.code === 27) {
                console.log('Index not found (already dropped or managed).');
            } else {
                console.error('Error dropping index:', err);
            }
            process.exit(0);
        }
    })
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        process.exit(1);
    });
