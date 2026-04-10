const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
console.log('Testing connection to:', uri.replace(/:([^@]+)@/, ':****@')); // Hide password

async function test() {
  try {
    await mongoose.connect(uri);
    console.log('Successfully connected to MongoDB Atlas!');
    process.exit(0);
  } catch (error) {
    console.error('Connection failed:', error);
    process.exit(1);
  }
}

test();
