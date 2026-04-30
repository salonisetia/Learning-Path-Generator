# Backend DB Ready TODO for Profile Save

**Goal:** Real save to your MongoDB collection (User + Profile).

**Files to Edit/Create:**
1. `backend/config/db.js` - Mongoose connect
2. `backend/models/Profile.js` - add preferredTech, projectType
3. `backend/server.js` - require db.connect(), mount profileRoutes
4. `backend/routes/profileRoutes.js` - real save with auth
5. `backend/routes/authRoutes.js` - real signup + jwt.sign
6. `backend/.env` - MONGO_URI, JWT_SECRET (use your Atlas URI)

**Current Step: 4. profileRoutes.js - [x] Real save with protect auth**

