const express = require('express');
const router = express.Router();
const {
  getBuses,
  getBus,
  createBus,
  updateBus,
  deleteBus
} = require('../controllers/busController');
const { protect, admin } = require('../middleware/auth');

router.route('/')
  .get(getBuses)
  .post(protect, admin, createBus);

router.route('/:id')
  .get(getBus)
  .put(protect, admin, updateBus)
  .delete(protect, admin, deleteBus);

module.exports = router;
