# Cloud-Based Bus Pass System

A full-stack web application for booking and managing bus passes online with cloud deployment capabilities.

## 🌟 Features

### User Features
- **User Registration & Login** - Secure JWT-based authentication
- **Browse Available Buses** - View all buses with routes, timing, and pricing
- **Book Bus Passes** - Easy online booking with seat selection
- **Digital Pass Generation** - Get unique pass ID for each booking
- **View My Passes** - Access all booked passes with status
- **Cancel Bookings** - Cancel confirmed passes with automatic refund
- **Mobile Responsive UI** - Works seamlessly on all devices

### Admin Features
- **Admin Dashboard** - Complete control over bus management
- **Add/Update/Delete Buses** - Manage bus fleet and routes
- **View All Bookings** - Monitor all user bookings
- **Seat Management** - Track available seats in real-time
- **Duplicate Booking Prevention** - Automatic validation system

## 🛠️ Technology Stack

### Frontend
- HTML5
- CSS3 (Responsive Design)
- Vanilla JavaScript (ES6+)

### Backend
- Node.js
- Express.js (REST API)
- JWT Authentication
- Mongoose ODM

### Database
- MongoDB Atlas (Cloud Database)

## 📁 Project Structure

```
bus-pass-system/
│
├── frontend/
│   ├── index.html          # Home page
│   ├── login.html          # Login page
│   ├── register.html       # Registration page
│   ├── buses.html          # Browse buses
│   ├── book.html           # Book bus pass
│   ├── my-pass.html        # User's bookings
│   ├── admin.html          # Admin dashboard
│   └── css/
│       └── style.css      # Responsive styles
│
├── backend/
│   ├── server.js           # Main server file
│   ├── config/
│   │   └── database.js     # MongoDB connection
│   ├── models/
│   │   ├── User.js         # User schema
│   │   ├── Bus.js          # Bus schema
│   │   └── Booking.js      # Booking schema
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   ├── busController.js     # Bus management
│   │   └── bookingController.js # Booking logic
│   ├── routes/
│   │   ├── auth.js         # Auth routes
│   │   ├── buses.js        # Bus routes
│   │   └── bookings.js     # Booking routes
│   ├── middleware/
│   │   └── auth.js         # JWT verification
│   └── scripts/
│       └── seed.js         # Database seeder
│
├── .env                    # Environment variables
├── package.json            # Dependencies
└── README.md              # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier works)

### Installation Steps

#### 1. Clone or Navigate to Project Directory
```bash
cd c:\Users\anura\Downloads\Cloud-Based-Bus-System
```

#### 2. Install Dependencies
```bash
npm install
```

This will install:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- express-validator
- nodemon (dev dependency)

#### 3. Configure Environment Variables

The `.env` file is already configured with your MongoDB connection string:
```
PORT=3000
MONGODB_URI=mongodb+srv://pratik189_db_user:pratik123@bus-pass-cluster.giupkki.mongodb.net/?appName=bus-pass-cluster
JWT_SECRET=your_jwt_secret_key_change_this_in_production_2024
NODE_ENV=development
```

**⚠️ Security Note:** Change the `JWT_SECRET` to a strong random string in production!

#### 4. Seed the Database

Run the seeder script to populate the database with sample data:
```bash
npm run seed
```

This will create:
- 5 sample buses with different routes
- 1 admin user (email: admin@buspass.com, password: admin123)

#### 5. Start the Application

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will start at `http://localhost:3000`

## 🎯 Usage Instructions

### For Regular Users

1. **Register/Login**
   - Visit http://localhost:3000
   - Click "Register" to create an account
   - Fill in your details and submit
   - You'll be automatically logged in

2. **Browse Buses**
   - After login, you'll see available buses
   - View route details, timing, and prices
   - Check seat availability

3. **Book a Pass**
   - Click "Book Now" on your preferred bus
   - Select journey date and number of seats
   - Review price summary
   - Click "Confirm Booking"
   - You'll receive a unique Pass ID

4. **View Your Passes**
   - Click "My Pass" in navigation
   - See all your bookings with status
   - View detailed pass information
   - Cancel bookings if needed

### For Admin Users

1. **Login as Admin**
   - Email: admin@buspass.com
   - Password: admin123

2. **Access Admin Dashboard**
   - After login, click "Admin Dashboard"
   - Two tabs available:
     - Manage Buses
     - View All Bookings

3. **Add New Bus**
   - Fill in the bus details form
   - Enter route information
   - Set pricing and seat count
   - Add amenities (optional)
   - Click "Add Bus"

4. **Manage Existing Buses**
   - View all buses in the list
   - Edit bus details
   - Delete buses (soft delete - marks as inactive)

5. **Monitor Bookings**
   - View all user bookings
   - See passenger details
   - Track booking status

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (Protected)

### Buses
- `GET /api/buses` - Get all buses (Public)
- `GET /api/buses/:id` - Get single bus (Public)
- `POST /api/buses` - Create bus (Admin only, Protected)
- `PUT /api/buses/:id` - Update bus (Admin only, Protected)
- `DELETE /api/buses/:id` - Delete bus (Admin only, Protected)

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings/my-passes` - Get user bookings (Protected)
- `GET /api/bookings/:id` - Get booking details (Protected)
- `DELETE /api/bookings/:id` - Cancel booking (Protected)
- `GET /api/bookings/admin/all` - Get all bookings (Admin only, Protected)

## ☁️ AWS EC2 Deployment Guide

### Step 1: Launch EC2 Instance

1. Go to AWS Console → EC2
2. Click "Launch Instance"
3. Choose Amazon Linux 2 or Ubuntu Server 20.04
4. Select instance type: t2.micro (Free Tier eligible)
5. Configure instance details
6. Add storage: 8GB minimum
7. Configure security group:
   - SSH (Port 22) - Your IP
   - HTTP (Port 80) - Anywhere
   - Custom TCP (Port 3000) - Anywhere
8. Create key pair and download it
9. Launch instance

### Step 2: Connect to EC2 Instance

**Windows (using PowerShell):**
```powershell
ssh -i "your-key.pem" ec2-user@your-ec2-ip
```

**Linux/Mac:**
```bash
chmod 400 your-key.pem
ssh -i "your-key.pem" ec2-user@your-ec2-ip
```

### Step 3: Install Node.js and Dependencies

```bash
# Update system packages
sudo yum update -y  # Amazon Linux
# OR
sudo apt update -y  # Ubuntu

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -  # Amazon Linux
sudo yum install-y nodejs

# OR for Ubuntu:
# curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
# sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

### Step 4: Install Git and Clone Repository

```bash
# Install git
sudo yum install git -y  # Amazon Linux
# OR
sudo apt install git -y  # Ubuntu

# Clone your repository
git clone https://github.com/yourusername/bus-pass-system.git
cd bus-pass-system
```

### Step 5: Install PM2 (Process Manager)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Setup PM2 to start on boot
pm2 startup
# Run the command it outputs
```

### Step 6: Configure Production Environment

```bash
# Create production .env file
nano .env
```

Update the following:
```
PORT=3000
MONGODB_URI=mongodb+srv://pratik189_db_user:pratik123@bus-pass-cluster.giupkki.mongodb.net/?appName=bus-pass-cluster
JWT_SECRET=your_super_secure_production_secret_key_2024
NODE_ENV=production
```

### Step 7: Install Dependencies and Build

```bash
# Install production dependencies
npm install --production
```

### Step 8: Seed Database (First Time Only)

```bash
npm run seed
```

### Step 9: Start Application with PM2

```bash
# Start the application
pm2 start backend/server.js --name bus-pass-system

# Save PM2 configuration
pm2 save

# Monitor the application
pm2 logs
pm2 monit
```

### Step 10: Setup Nginx as Reverse Proxy (Optional but Recommended)

```bash
# Install Nginx
sudo yum install nginx -y  # Amazon Linux
# OR
sudo apt install nginx -y  # Ubuntu

# Configure Nginx
sudo nano /etc/nginx/conf.d/bus-pass-system.conf
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx

# Enable Nginx to start on boot
sudo systemctl enable nginx
```

### Step 11: Setup SSL with Let's Encrypt (Recommended)

```bash
# Install Certbot
sudo yum install certbot python3-certbot-nginx -y  # Amazon Linux
# OR
sudo apt install certbot python3-certbot-nginx -y  # Ubuntu

# Get SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal test
sudo certbot renew --dry-run
```

## 🔧 Useful Commands

### Local Development
```bash
# Start development server
npm run dev

# Start production server
npm start

# Seed database
npm run seed
```

### EC2/Production Management
```bash
# View PM2 logs
pm2 logs bus-pass-system

# Restart application
pm2 restart bus-pass-system

# Stop application
pm2 stop bus-pass-system

# Monitor application
pm2 monit

# View application status
pm2 status
```

## 🛡️ Security Best Practices

1. **Change JWT Secret** - Use a strong, random secret in production
2. **Use HTTPS** - Always use SSL certificates in production
3. **Environment Variables** - Never commit sensitive data to version control
4. **Input Validation** - All inputs are validated server-side
5. **Password Hashing** - Passwords are hashed using bcrypt
6. **CORS Protection** - Configured for cross-origin requests
7. **Regular Updates** - Keep dependencies updated

## 📱 Mobile Responsiveness

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet(768px - 1023px)
- Mobile (320px - 767px)

## 🎨 Key Features Explained

### Duplicate Booking Prevention
The system automatically checks if a user already has a confirmed booking for the same bus on the same date before allowing a new booking.

### Unique Pass ID Generation
Each booking gets a unique alphanumeric pass ID (e.g., BP-ABC123-XYZ789) generated using timestamp and random strings.

### Seat Management
When a booking is made, available seats are automatically reduced. When cancelled, seats are restored.

### Soft Delete
Buses are marked as inactive instead of being permanently deleted, preserving booking history.

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### MongoDB Connection Failed
- Check internet connection
- Verify MongoDB URI in.env
- Ensure MongoDB Atlas allows connections from your IP

### PM2 Issues
```bash
# Restart PM2
pm2 restart all

# Clear PM2 logs
pm2 flush
```

## 📄 License

This project is open-source and available under the MIT License.

## 👥 Support

For issues or questions:
- Check the code comments
- Review error logs in PM2
- Verify environment variables
- Check MongoDB Atlas connection

## 🎉 Next Steps

After deployment:
1. Test all features thoroughly
2. Create additional admin users if needed
3. Customize branding and colors
4. Add more features based on requirements
5. Set up monitoring and alerts
6. Implement analytics

---

**Happy Coding! 🚌✨**
