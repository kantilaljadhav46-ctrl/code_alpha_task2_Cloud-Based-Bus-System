const Bus = require('../models/Bus');

// @desc    Get all buses
// @route   GET /api/buses
// @access  Public
exports.getBuses = async (req, res) => {
  try {
   const buses = await Bus.find({ isActive: true });

   res.status(200).json({
      success: true,
     count: buses.length,
      data: buses
    });
  } catch (error) {
   console.error('Get buses error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error fetching buses'
    });
  }
};

// @desc    Get single bus
// @route   GET /api/buses/:id
// @access  Public
exports.getBus = async (req, res) => {
  try {
   const bus = await Bus.findById(req.params.id);

    if (!bus) {
     return res.status(404).json({
        success: false,
        message: 'Bus not found'
      });
    }

   res.status(200).json({
      success: true,
      data: bus
    });
  } catch (error) {
   console.error('Get bus error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error fetching bus details'
    });
  }
};

// @desc    Create new bus (Admin only)
// @route   POST /api/buses
// @access  Private/Admin
exports.createBus = async (req, res) => {
  try {
   const bus = await Bus.create(req.body);

   res.status(201).json({
      success: true,
      message: 'Bus created successfully',
      data: bus
    });
  } catch (error) {
   console.error('Create bus error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error creating bus'
    });
  }
};

// @desc    Update bus (Admin only)
// @route   PUT /api/buses/:id
// @access  Private/Admin
exports.updateBus = async (req, res) => {
  try {
   const bus = await Bus.findByIdAndUpdate(
     req.params.id,
     req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!bus) {
     return res.status(404).json({
        success: false,
        message: 'Bus not found'
      });
    }

   res.status(200).json({
      success: true,
      message: 'Bus updated successfully',
      data: bus
    });
  } catch (error) {
   console.error('Update bus error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error updating bus'
    });
  }
};

// @desc    Delete bus (Admin only)
// @route   DELETE /api/buses/:id
// @access  Private/Admin
exports.deleteBus = async (req, res) => {
  try {
   const bus = await Bus.findById(req.params.id);

    if (!bus) {
     return res.status(404).json({
        success: false,
        message: 'Bus not found'
      });
    }

    // Soft delete - mark as inactive
    bus.isActive = false;
    await bus.save();

   res.status(200).json({
      success: true,
      message: 'Bus deleted successfully'
    });
  } catch (error) {
   console.error('Delete bus error:', error);
   res.status(500).json({
      success: false,
      message: 'Server error deleting bus'
    });
  }
};
