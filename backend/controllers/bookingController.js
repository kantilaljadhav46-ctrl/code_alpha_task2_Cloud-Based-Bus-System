const Booking = require('../models/Booking');
const Bus = require('../models/Bus');

// @desc   Create new booking
// @route  POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
  try {
   const { busId, journeyDate, seatNumber } = req.body;

    // Check if bus exists
   const bus = await Bus.findById(busId);
    if (!bus) {
     return res.status(404).json({
        success: false,
        message: 'Bus not found'
      });
    }

    // Check if seats are available
    if (bus.seatsAvailable < seatNumber) {
     return res.status(400).json({
        success: false,
        message: 'Not enough seats available'
      });
    }

    // Check for duplicate booking (same user, same bus, same date)
   const existingBooking = await Booking.findOne({
      userId: req.user._id,
      busId: busId,
      journeyDate: journeyDate,
      status: 'confirmed'
    });

    if (existingBooking) {
     return res.status(400).json({
        success: false,
        message: 'You already have a booking for this bus on this date'
      });
    }

    // Calculate total price
   const totalPrice = bus.price * seatNumber;

    // Create booking
   const booking = await Booking.create({
      userId: req.user._id,
      busId: busId,
      busDetails: {
        name: bus.name,
        route: bus.route,
        timing: bus.timing,
        busType: bus.busType
      },
      journeyDate,
      price: totalPrice,
      passengerName: req.user.name,
      passengerEmail: req.user.email,
      seatNumber
    });

    // Update bus seats availability
    bus.seatsAvailable -= seatNumber;
    await bus.save();

   res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully',
      data: booking
    });
  } catch (error) {
   console.error('Create booking error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error creating booking'
    });
  }
};

// @desc  Get user bookings
// @route GET /api/bookings/my-passes
// @access  Private
exports.getMyBookings = async (req, res) => {
  try {
   const bookings = await Booking.find({ userId: req.user._id })
      .sort('-bookingDate')
      .populate('busId', 'name route');

   res.status(200).json({
      success: true,
     count: bookings.length,
      data: bookings
    });
  } catch (error) {
   console.error('Get bookings error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error fetching bookings'
    });
  }
};

// @desc  Get single booking
// @route GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
  try {
   const booking = await Booking.findById(req.params.id);

    if (!booking) {
     return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if booking belongs to user or user is admin
    if (booking.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
     return res.status(403).json({
        success: false,
        message: 'Not authorized to view this booking'
      });
    }

   res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
   console.error('Get booking error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error fetching booking details'
    });
  }
};

// @desc   Cancel booking
// @route  DELETE /api/bookings/:id
// @access  Private
exports.cancelBooking = async (req, res) => {
  try {
   const booking = await Booking.findById(req.params.id);

    if (!booking) {
     return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if booking belongs to user or user is admin
    if (booking.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
     return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking'
      });
    }

    // Update booking status
    booking.status = 'cancelled';
    await booking.save();

    // Update bus seats availability
   const bus = await Bus.findById(booking.busId);
    if (bus) {
      bus.seatsAvailable += booking.seatNumber;
      await bus.save();
    }

   res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
   console.error('Cancel booking error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error cancelling booking'
    });
  }
};

// @desc  Get all bookings (Admin only)
// @route GET /api/bookings/admin/all
// @access  Private/Admin
exports.getAllBookings = async (req, res) => {
  try {
   const bookings = await Booking.find()
      .sort('-bookingDate')
      .populate('userId', 'name email')
      .populate('busId', 'name route');

   res.status(200).json({
      success: true,
     count: bookings.length,
      data: bookings
    });
  } catch (error) {
   console.error('Get all bookings error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error fetching all bookings'
    });
  }
};
