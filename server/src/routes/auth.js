// const express = require('express');
// const router = express.Router();
// const bcrypt = require('bcryptjs');
// const User = require('../models/User'); // import User model

// // @route POST /api/register
// // @desc Register a new user
// router.post('/register', async (req, res) => {
//   const { username, email, password } = req.body;

//   // 1️⃣ Check if user already exists
//   const existingUser = await User.findOne({ email });
//   if (existingUser) return res.status(400).json({ message: 'User already exists' });

//   // 2️⃣ Hash the password
//   const salt = await bcrypt.genSalt(10);
//   const hashedPassword = await bcrypt.hash(password, salt);

//   // 3️⃣ Create new user
//   const newUser = new User({
//     username,
//     email,
//     password: hashedPassword
//   });

//   try {
//     const savedUser = await newUser.save();
//     res.status(201).json({ message: 'User registered successfully', userId: savedUser._id });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// });

// module.exports = router;
