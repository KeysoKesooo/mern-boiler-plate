// test-mongoose.js
const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/mern_test'; // replace if using Atlas

// 1. Connect to MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected!'))
.catch(err => console.error('MongoDB connection error:', err));

// 2. Define a simple model
const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: String
}));

// 3. Create and save a document
async function runTest() {
  const user = new User({ name: 'Alice', email: 'alice@example.com' });
  await user.save();
  console.log('User saved:', user);

  // 4. Fetch all users
  const users = await User.find();
  console.log('All users:', users);

  // Close connection
  mongoose.connection.close();
}

runTest();
