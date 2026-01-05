const express = require('express');
const router = express.Router();
const { createTicket, getTickets, getAllTickets, updateTicket } = require('../controllers/ticketController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getTickets)
  .post(protect, createTicket);

router.route('/all').get(protect, admin, getAllTickets);

router.route('/:id').put(protect, admin, updateTicket);

module.exports = router ; 