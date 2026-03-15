# 🏗️ System Architecture - Cloud-Based Bus Pass System

## System Overview Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                         (Frontend)                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │   Home  │  │  Login  │  │ Register │  │  Buses  │       │
│  │  Page    │  │  Page    │  │   Page   │  │   Page   │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                     │
│  │   Book   │  │  My Pass │  │  Admin  │                     │
│  │  Page    │  │  Page    │  │Dashboard │                     │
│  └──────────┘  └──────────┘  └──────────┘                     │
│                                                                 │
│                    Responsive CSS (607 lines)                   │
└─────────────────────────────────────────────────────────────────┘
                              ↕ HTTP/HTTPS
┌─────────────────────────────────────────────────────────────────┐
│                      API LAYER (Express.js)                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────────────────────────────────────────┐        │
│  │           Middleware Stack                         │        │
│  │  • CORS                                            │        │
│  │  • JSON Parser                                    │        │
│  │  • URL Encoded Parser                            │        │
│  │  • Static File Server                            │        │
│  │  • JWT Verification                               │        │
│  │  • Role-Based Access Control                      │        │
│  └────────────────────────────────────────────────────┘        │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ Auth Routes  │  │  Bus Routes  │  │Booking Routes│         │
│  │              │  │              │  │              │         │
│  │ /register   │  │ GET /buses  │  │ POST  /     │         │
│  │ /login      │  │ GET /:id   │  │ GET   /my-  │         │
│  │ GET /me    │  │ POST /       │  │ GET   /:id  │         │
│  │              │  │ PUT   /:id  │  │ DELETE /:id  │         │
│  │              │  │ DELETE /:id  │  │ GET   /all  │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│         ↓                  ↓                  ↓                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │    Auth      │  │    Bus       │  │   Booking    │         │
│  │  Controller  │  │  Controller  │  │  Controller  │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└─────────────────────────────────────────────────────────────────┘
                              ↕ Mongoose ODM
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER (MongoDB Atlas)               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Cloud Database Cluster                                        │
│  ┌────────────────────────────────────────────────────┐        │
│  │                                                    │        │
│  │  ┌─────────────┐  ┌─────────────┐  ┌───────────┐ │        │
│  │  │   users     │  │    buses   │  │ bookings  │ │        │
│  │  │ Collection  │  │ Collection  │  │Collection │ │        │
│  │  │             │  │             │  │           │ │        │
│  │  │ • _id      │  │ • _id      │  │ • _id    │ │        │
│  │  │ • name     │  │ • name     │  │ • userId  │ │        │
│  │  │ • email     │  │ • route    │  │ • busId   │ │        │
│  │  │ • password  │  │ • price     │  │ • passId  │ │        │
│  │  │ • role      │  │ • timing    │  │ • journey │ │        │
│  │  │ • createdAt │  │ • seats     │  │ • price   │ │        │
│  │  │             │  │ • type      │  │ • status  │ │        │
│  │  │             │  │ • amenities │  │ • seatNo  │ │        │
│  │  │             │  │ • isActive  │  │ • booking │ │        │
│  │  └─────────────┘  └─────────────┘  └───────────┘ │        │
│  │                                                    │        │
│  └────────────────────────────────────────────────────┘        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagrams

### 1. User Registration Flow

```
User (Browser)
    │
    │ 1. Enters name, email, password
    ↓
Register Page (/register.html)
    │
    │ 2. Validates input (client-side)
    ↓
JavaScript Event Handler
    │
    │ 3. POST /api/auth/register
    │    { name, email, password }
    ↓
Express Server
    │
    │ 4. JSON Parser Middleware
    ↓
Auth Controller (register function)
    │
    │ 5. Check if user exists
    │ 6. Hash password (bcrypt)
    │ 7. Create user in MongoDB
    ↓
MongoDB Atlas
    │
    │ 8. Save user document
    ↓
Auth Controller
    │
    │ 9. Generate JWT token
    │ 10. Return user data + token
    ↓
Browser JavaScript
    │
    │ 11. Save token to localStorage
    │ 12. Redirect to /buses
    ↓
User sees buses page (logged in)
```

---

### 2. Bus Booking Flow

```
User (Logged In)
    │
    │ 1. Clicks "Book Now" on bus card
    ↓
Buses Page (/buses.html)
    │
    │ 2. Navigate to/book?busId=XXX
    ↓
Book Page (/book.html)
    │
    │ 3. Fetch bus details from API
    │   GET /api/buses/:id
    ↓
Bus Controller
    │
    │ 4. Query MongoDB for bus
    ↓
MongoDB Atlas
    │
    │ 5. Return bus document
    ↓
Book Page (displays bus info)
    │
    │ 6. User fills booking form:
    │    - Journey date
    │    - Number of seats
    │    - Passenger details (auto-filled)
    │
    │ 7. Calculate total price
    │
    │ 8. POST /api/bookings
    │    { busId, journeyDate, seatNumber, ... }
    │    Headers: Authorization: Bearer <token>
    ↓
Express Server
    │
    │ 9. JWT Middleware verifies token
    ↓
Booking Controller (createBooking)
    │
    │ 10. Validate bus exists
    │ 11. Check seat availability
    │ 12. Check for duplicate booking
    ↓
MongoDB Atlas
    │
    │ 13. Transaction:
    │    - Create booking document
    │    - Generate unique Pass ID
    │    - Update bus.seatsAvailable
    ↓
Booking Controller
    │
    │ 14. Return booking confirmation
    │     with Pass ID
    ↓
Browser JavaScript
    │
    │ 15. Show success message
    │ 16. Redirect to/my-pass
    ↓
User sees digital pass with Pass ID
```

---

### 3. Admin Bus Management Flow

```
Admin User
    │
    │ 1. Logs in with admin credentials
    ↓
Login Page
    │
    │ 2. POST /api/auth/login
    ↓
Auth Controller
    │
    │ 3. Verify credentials
    │ 4. Check role = 'admin'
    │ 5. Generate JWT token with admin role
    ↓
Admin Dashboard (/admin.html)
    │
    │ 6. Displays two tabs:
    │    - Manage Buses
    │    - View All Bookings
    │
    │ 7. Admin fills "Add Bus" form:
    │    - Bus name, type, route
    │    - Timing, duration, price
    │    - Seat count, amenities
    │
    │ 8. POST /api/buses
    │    Headers: Authorization: Bearer <admin-token>
    ↓
Express Server
    │
    │ 9. JWT Middleware verifies token
    │ 10. Admin middleware checks role
    ↓
Bus Controller (createBus)
    │
    │ 11. Validate all fields
    │ 12. Create bus document
    ↓
MongoDB Atlas
    │
    │ 13. Insert bus into collection
    ↓
Bus Controller
    │
    │ 14. Return created bus
    ↓
Admin Dashboard
    │
    │ 15. Update bus list display
    │ 16. Show success message
    ↓
New bus appears in available buses
```

---

## Component Interaction Diagram

```
┌────────────────────────────────────────────────────────────┐
│                        CLIENT TIER                         │
│                                                            │
│  ┌──────────────────────────────────────────────────┐     │
│  │  HTML Pages (7 pages)                            │     │
│  │  • index.html, login.html, register.html         │     │
│  │  • buses.html, book.html, my-pass.html           │     │
│  │  • admin.html                                    │     │
│  └──────────────────────────────────────────────────┘     │
│                          ↕                                 │
│  ┌──────────────────────────────────────────────────┐     │
│  │  CSS Stylesheet                                  │     │
│  │  • style.css (607 lines, responsive)             │     │
│  └──────────────────────────────────────────────────┘     │
│                          ↕                                 │
│  ┌──────────────────────────────────────────────────┐     │
│  │  JavaScript (Vanilla, ES6+)                      │     │
│  │  • DOM manipulation                              │     │
│  │  • API calls (fetch)                             │     │
│  │  • State management (localStorage)               │     │
│  │  • Event handling                                │     │
│  └──────────────────────────────────────────────────┘     │
└────────────────────────────────────────────────────────────┘
                           ↕ HTTP/HTTPS
┌────────────────────────────────────────────────────────────┐
│                     APPLICATION TIER                       │
│                                                            │
│  ┌──────────────────────────────────────────────────┐     │
│  │  Express.js Server                              │     │
│  │                                                  │     │
│  │  ┌────────────────────────────────────────┐     │     │
│  │  │  Middleware Layer                     │     │     │
│  │  │  • cors()                              │     │     │
│  │  │  • express.json()                      │     │     │
│  │  │  • express.static()                    │     │     │
│  │  │  • Custom auth middleware              │     │     │
│  │  └────────────────────────────────────────┘     │     │
│  │                                                  │     │
│  │  ┌────────────────────────────────────────┐     │     │
│  │  │  Route Layer                          │     │     │
│  │  │  • /api/auth/* (3 routes)              │     │     │
│  │  │  • /api/buses/* (5 routes)             │     │     │
│  │  │  • /api/bookings/* (5 routes)          │     │     │
│  │  └────────────────────────────────────────┘     │     │
│  │                                                  │     │
│  │  ┌────────────────────────────────────────┐     │     │
│  │  │  Controller Layer                     │     │     │
│  │  │  • authController.js                  │     │     │
│  │  │  • busController.js                   │     │     │
│  │  │  • bookingController.js               │     │     │
│  │  └────────────────────────────────────────┘     │     │
│  └──────────────────────────────────────────────────┘     │
│                          ↕                                 │
│  ┌──────────────────────────────────────────────────┐     │
│  │  Models & Business Logic                         │     │
│  │  • User Model (with bcrypt)                      │     │
│  │  • Bus Model (with validation)                   │     │
│  │  • Booking Model (with auto Pass ID)             │     │
│  └──────────────────────────────────────────────────┘     │
└────────────────────────────────────────────────────────────┘
                           ↕ Mongoose ODM
┌────────────────────────────────────────────────────────────┐
│                       DATA TIER                            │
│                                                            │
│  ┌──────────────────────────────────────────────────┐     │
│  │  MongoDB Atlas (Cloud Database)                  │     │
│  │                                                  │     │
│  │  ┌────────────────────────────────────────┐     │     │
│  │  │  Collections                           │     │     │
│  │  │  • users (authentication, profiles)    │     │     │
│  │  │  • buses (fleet inventory)             │     │     │
│  │  │  • bookings (transaction history)      │     │     │
│  │  └────────────────────────────────────────┘     │     │
│  │                                                  │     │
│  │  Features:                                       │     │
│  │  • Automatic replication                         │     │
│  │  • High availability                             │     │
│  │  • Scalable storage                              │     │
│  │  • Secure connection (SSL/TLS)                   │     │
│  └──────────────────────────────────────────────────┘     │
└────────────────────────────────────────────────────────────┘
```

---

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Security Layers                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Layer 1: Transport Security                            │
│  ┌─────────────────────────────────────────────┐       │
│  │ • HTTPS/SSL (Production)                    │       │
│  │ • Secure cookies                           │       │
│  │ • CORS configuration                        │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  Layer 2: Authentication                                │
│  ┌─────────────────────────────────────────────┐       │
│  │ • JWT token-based authentication            │       │
│  │ • Token expiration (30 days)                │       │
│  │ • Token stored in localStorage              │       │
│  │ • Bearer token in Authorization header     │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  Layer 3: Password Security                             │
│  ┌─────────────────────────────────────────────┐       │
│  │ • bcrypt hashing (10 salt rounds)           │       │
│  │ • Salt generation per password              │       │
│  │ • Password never sent back to client        │       │
│  │ • Minimum 6 characters                      │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  Layer 4: Authorization                                 │
│  ┌─────────────────────────────────────────────┐       │
│  │ • Role-based access control (RBAC)          │       │
│  │ • User role (default)                       │       │
│  │ • Admin role (elevated permissions)         │       │
│  │ • Protected routes middleware               │       │
│  │ • Route-level permission checks             │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  Layer 5: Input Validation                              │
│  ┌─────────────────────────────────────────────┐       │
│  │ • Server-side validation                    │       │
│  │ • Required field checks                     │       │
│  │ • Type validation                           │       │
│  │ • Range validation (price, seats)           │       │
│  │ • Email format validation                   │       │
│  │ • XSS prevention                            │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  Layer 6: Database Security                             │
│  ┌─────────────────────────────────────────────┐       │
│  │ • MongoDB Atlas security                    │       │
│  │ • IP whitelist                              │       │
│  │ • Database user authentication              │       │
│  │ • Encrypted connection                      │       │
│  │ • Schema validation                         │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  Layer 7: Environment Security                          │
│  ┌─────────────────────────────────────────────┐       │
│  │ • .env file for secrets                     │       │
│  │ • .gitignore excludes sensitive data        │       │
│  │ • JWT_SECRET environment variable           │       │
│  │ • MongoDB URI environment variable          │       │
│  │ • No hardcoded credentials                  │       │
│  └─────────────────────────────────────────────┘       │
└─────────────────────────────────────────────────────────┘
```

---

## Deployment Architecture(AWS EC2)

```
┌────────────────────────────────────────────────────────────┐
│                      Internet                              │
└────────────────────────────────────────────────────────────┘
                            ↕
┌────────────────────────────────────────────────────────────┐
│              AWS EC2 Instance (t2.micro)                   │
│                                                            │
│  ┌──────────────────────────────────────────────────┐     │
│  │              Security Group                      │     │
│  │  • Port 80 (HTTP) - Open                         │     │
│  │  • Port 443 (HTTPS) - Open                       │     │
│  │  • Port 3000 (App) - Nginx proxy                 │     │
│  │  • Port 22 (SSH) - Restricted IP                 │     │
│  └──────────────────────────────────────────────────┘     │
│                            ↕                               │
│  ┌──────────────────────────────────────────────────┐     │
│  │              Nginx (Reverse Proxy)               │     │
│  │  • Listens on port 80/443                        │     │
│  │  • Forwards to localhost:3000                    │     │
│  │  • SSL termination (Let's Encrypt)               │     │
│  │  • Request routing                               │     │
│  └──────────────────────────────────────────────────┘     │
│                            ↕                               │
│  ┌──────────────────────────────────────────────────┐     │
│  │           PM2 (Process Manager)                  │     │
│  │  • Manages Node.js process                      │     │
│  │  • Auto-restart on crash                         │     │
│  │  • Log rotation                                  │     │
│  │  • Startup on boot                               │     │
│  │  • Cluster mode (optional scaling)               │     │
│  └──────────────────────────────────────────────────┘     │
│                            ↕                               │
│  ┌──────────────────────────────────────────────────┐     │
│  │         Node.js Application                      │     │
│  │  • Express.js server                            │     │
│  │  • Running on port 3000                          │     │
│  │  • Production mode (NODE_ENV=production)         │     │
│  │  • Optimized for performance                     │     │
│  └──────────────────────────────────────────────────┘     │
│                            ↕                               │
│  ┌──────────────────────────────────────────────────┐     │
│  │         MongoDB Atlas (Cloud)                    │     │
│  │  • Connection via MongoDB URI                    │     │
│  │  • Free tier (512MB) sufficient                  │     │
│  │  • Automatic backups                             │     │
│  │  • Global distribution                           │     │
│  └──────────────────────────────────────────────────┘     │
└────────────────────────────────────────────────────────────┘
```

---

This architecture ensures:
✅ Scalability
✅ High Availability
✅ Security
✅ Performance
✅ Maintainability
✅ Cloud-readiness
