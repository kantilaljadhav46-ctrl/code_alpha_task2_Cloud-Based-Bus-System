const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Bus = require('../models/Bus');

// Load environment variables
dotenv.config();

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
   console.log('MongoDB Connected Successfully');
  } catch (error) {
   console.error(`Database Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// Sample data
const sampleBuses = [
  {
    name: 'Mumbai Express',
    route: {
      from: 'Mumbai',
      to: 'Pune'
    },
    price: 500,
    timing: {
      departure: '06:00 AM',
      arrival: '10:30 AM'
    },
    duration: '4h 30m',
    seatsAvailable: 40,
    totalSeats: 40,
    busType: 'AC',
    amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'Blanket'],
    isActive: true
  },
  {
    name: 'Delhi Luxury',
    route: {
      from: 'Delhi',
      to: 'Jaipur'
    },
    price: 800,
    timing: {
      departure: '07:00 PM',
      arrival: '12:00 AM'
    },
    duration: '5h',
    seatsAvailable: 35,
    totalSeats: 40,
    busType: 'Sleeper',
    amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'Snacks', 'Blanket'],
    isActive: true
  },
  {
    name: 'Bangalore City Liner',
    route: {
      from: 'Bangalore',
      to: 'Chennai'
    },
    price: 600,
    timing: {
      departure: '09:00 PM',
      arrival: '05:00 AM'
    },
    duration: '8h',
    seatsAvailable: 38,
    totalSeats: 40,
    busType: 'Non-AC',
    amenities: ['Charging Point', 'Water Bottle'],
    isActive: true
  },
  {
    name: 'Hyderabad Fast Track',
    route: {
      from: 'Hyderabad',
      to: 'Vijayawada'
    },
    price: 450,
    timing: {
      departure: '05:30 AM',
      arrival: '09:30 AM'
    },
    duration: '4h',
    seatsAvailable: 40,
    totalSeats: 40,
    busType: 'Seater',
    amenities: ['Water Bottle'],
    isActive: true
  },
  {
    name: 'Goa Beach Shuttle',
    route: {
      from: 'Panaji',
      to: 'Margao'
    },
    price: 300,
    timing: {
      departure: '10:00 AM',
      arrival: '12:00 PM'
    },
    duration: '2h',
    seatsAvailable: 30,
    totalSeats: 35,
    busType: 'Non-AC',
    amenities: ['WiFi', 'Water Bottle'],
    isActive: true
  }
];

const adminUser = {
  name: 'Admin User',
  email: 'admin@buspass.com',
  password: 'admin123',
  role: 'admin'
};

// Seed database
const seedDatabase = async () => {
  try {
    // Clear existing data
    await Bus.deleteMany({});
    await User.deleteMany({});
   console.log('Cleared existing data');

    // Insert buses
   const insertedBuses = await Bus.insertMany(sampleBuses);
   console.log(`Inserted ${insertedBuses.length} buses`);

    // Create admin user
   const admin = await User.create(adminUser);
   console.log('Created admin user:', admin.email);

   console.log('\n✅ Database seeded successfully!');
   console.log('\n📊 Summary:');
   console.log(`   - Buses added: ${insertedBuses.length}`);
   console.log(`   - Admin user created: ${admin.email}`);
   console.log(`   - Admin password: admin123`);
   console.log('\n🚌 Sample Bus Routes:');
    insertedBuses.forEach(bus => {
     console.log(`   - ${bus.name}: ${bus.route.from} → ${bus.route.to} (₹${bus.price})`);
    });

    process.exit(0);
  } catch (error) {
   console.error('\n❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
connectDB().then(() => {
  seedDatabase();
});
