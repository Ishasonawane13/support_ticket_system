const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/userModel'); 
const connectDB = require('./config/db'); 

dotenv.config();

const importData = async () => {
  try {
    await connectDB();

    await User.deleteMany(); 
    console.log('Data Destroyed...');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('123456', salt); 
    
    const users = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: hashedPassword,
        isAdmin: true, 
      },
      {
        name: 'John Doe',
        email: 'user@example.com',
        password: hashedPassword,
        isAdmin: false,
      },
    ];

    await User.insertMany(users);

    console.log('Data Imported Success!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();