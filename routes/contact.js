const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ContactMessage = require('../models/ContactMessage');

// @route   POST api/contact
// @desc    Submit a contact form message
// @access  Public
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const newMessage = new ContactMessage({
      name,
      email,
      message
    });

    const msg = await newMessage.save();
    res.json(msg);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/contact
// @desc    Get all contact form messages
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;