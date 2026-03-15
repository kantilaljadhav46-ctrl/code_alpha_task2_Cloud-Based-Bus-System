# Quick Start Guide - Cloud-Based Bus Pass System

## 🚀 Get Started in 3 Minutes

### Step 1: Install Dependencies (First Time Only)
```bash
cd c:\Users\anura\Downloads\Cloud-Based-Bus-System
npm install
```

### Step 2: Seed the Database(First Time Only)
```bash
npm run seed
```

This creates:
- 5 sample buses with different routes
- 1 admin user for testing

### Step 3: Start the Application
```bash
npm run dev
```

The application will start at **http://localhost:3000**

---

## 🎯 Test the Application

### As Admin User
1. Go to http://localhost:3000
2. Click "Login"
3. Use these credentials:
   - **Email:** admin@buspass.com
   - **Password:** admin123
4. After login, you'll see "Admin Dashboard" link
5. Click it to manage buses and view all bookings

### As Regular User
1. Go to http://localhost:3000
2. Click "Register"
3. Fill in your details:
   - Name: Your name
   - Email: Your email
   - Password: Any password (min 6 characters)
4. You'll be automatically logged in
5. Browse available buses
6. Click "Book Now" on any bus
7. Select journey date and seats
8. Confirm booking
9. You'll get a unique Pass ID
10. View your pass in "My Pass" section

---

## 📱 Pages Overview

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Landing page with features |
| Login | `/login` | User login form |
| Register | `/register` | New user registration |
| Buses | `/buses` | Browse all available buses |
| Book | `/book?busId=ID` | Book a specific bus |
| My Pass | `/my-pass` | View your bookings |
| Admin | `/admin` | Admin dashboard (admin only) |

---

## 🔧 Common Commands

```bash
# Development mode (auto-reload on changes)
npm run dev

# Production mode
npm start

# Re-seed database(clears and recreates data)
npm run seed
```

---

## 🎨 Sample Bus Routes (Pre-loaded)

1. **Mumbai Express**
   - Route: Mumbai → Pune
   - Price: ₹500
   - Type: AC
   - Duration: 4h 30m

2. **Delhi Luxury**
   - Route: Delhi → Jaipur
   - Price: ₹800
   - Type: Sleeper
   - Duration: 5h

3. **Bangalore City Liner**
   - Route: Bangalore → Chennai
   - Price: ₹600
   - Type: Non-AC
   - Duration: 8h

4. **Hyderabad Fast Track**
   - Route: Hyderabad → Vijayawada
   - Price: ₹450
   - Type: Seater
   - Duration: 4h

5. **Goa Beach Shuttle**
   - Route: Panaji → Margao
   - Price: ₹300
   - Type: Non-AC
   - Duration: 2h

---

## ✨ Key Features to Test

### Booking Flow
1. Browse buses (no login required)
2. Click "Book Now" (will prompt login if not logged in)
3. Select journey date (future dates only)
4. Choose number of seats (1-10)
5. Review total price calculation
6. Confirm booking
7. Receive unique Pass ID (format: BP-XXX-YYY)

### Admin Features
1. Login as admin
2. Navigate to "Admin Dashboard"
3. **Manage Buses Tab:**
   - Add new bus with complete details
   - View all buses
   - Delete buses (soft delete)
4. **View Bookings Tab:**
   - See all user bookings
   - Check passenger details
   - Monitor booking status

### User Features
1. View personal booking history
2. Check pass details (route, timing, seat number)
3. Cancel bookings (with confirmation)
4. See real-time seat availability

---

## 🔐 Security Features

- ✅ All passwords hashed with bcrypt
- ✅ JWT token authentication
- ✅ Protected API endpoints
- ✅ Role-based access control (user/admin)
- ✅ Input validation server-side
- ✅ Duplicate booking prevention

---

## 📊 Database Schema

### Collections Created:
1. **users** - User accounts (with role field)
2. **buses** - Bus fleet information
3. **bookings** - All pass bookings

### Default Admin:
- Email: admin@buspass.com
- Password: admin123 (hashed in database)
- Role: admin

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### MongoDB Connection Error
- Check internet connection
- Verify MongoDB URI in `.env` file
- Ensure MongoDB Atlas allows connections from your IP

### Dependencies Not Installed
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Server Won't Start
```bash
# Check Node.js version (should be 14+)
node --version

# Reinstall dependencies
npm install
```

---

## 🎯 API Testing (Optional)

You can test the API directly using tools like Postman or curl:

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@buspass.com\",\"password\":\"admin123\"}"
```

### Get All Buses
```bash
curl http://localhost:3000/api/buses
```

---

## 💡 Tips

1. **First Time Setup:** Always run `npm run seed` after fresh install
2. **Development:** Use `npm run dev` for auto-reload on code changes
3. **Testing:** Create multiple user accounts to test booking system
4. **Admin Access:** Use the pre-created admin account for dashboard access
5. **Mobile Testing:** Use browser DevTools to test responsive design

---

## 🎉 You're Ready!

The application is now running and ready to use. Open your browser and visit:

**http://localhost:3000**

Enjoy testing the Cloud-Based Bus Pass System! 🚌✨
