const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getBooking,
  cancelBooking,
  getAllBookings
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/auth');

router.route('/')
  .post(protect, createBooking);

router.route('/my-passes')
  .get(protect, getMyBookings);

router.route('/admin/all')
  .get(protect, admin, getAllBookings);

router.route('/:id')
  .get(protect, getBooking)
  .delete(protect, cancelBooking);

module.exports = router;
