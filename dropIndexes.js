const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./server/models/User');

dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/eco_track_db';

mongoose.connect(uri)
    .then(async () => {
        console.log('MongoDB Connected for Index Cleanup');

        try {
            // List indexes
            const indexes = await User.collection.indexes();
            console.log('Current Indexes:', indexes);

            // Drop username index if it exists
            const usernameIndexList = indexes.filter(idx => idx.key.username);

            for (const idx of usernameIndexList) {
                console.log(`Dropping index: ${idx.name}`);
                await User.collection.dropIndex(idx.name);
            }

            console.log('Legacy indexes dropped. Mongoose will rebuild necessary indexes on restart.');
            process.exit(0);
        } catch (err) {
            console.error('Error dropping indexes:', err);
            process.exit(1);
        }
    })
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        process.exit(1);
    });
