# MiniGram — Realtime Social Feed

A lightweight Instagram‑style social media application built with Node.js, Express, MongoDB and Socket.IO. Users can upload posts, like, comment in realtime, and interact through a modern UI inspired by Meta and X.

---

## Features Overview

### Phase 1 — Authentication & Base Setup

* Express server setup
* MongoDB connection using Mongoose
* User signup & login (bcrypt password hashing)
* Session based authentication
* Protected routes middleware

### Phase 2 — Posts & Uploads

* Create posts with image upload (Cloudinary storage)
* Post ownership system
* Edit & delete only by author
* RESTful routing (GET / POST / PUT / DELETE)

### Phase 3 — Feed & Pagination

* Global feed
* Pagination (4 posts per page)
* Author population using MongoDB references

### Phase 4 — Likes System

* Toggle like/unlike
* Like count stored per post
* User specific like tracking
* Animated UI feedback

### Phase 5 — Realtime Comments (Socket.IO)

* Add comments without refresh
* Broadcast comments to all connected users instantly
* Live synchronized feed

### Phase 6 — UI & UX

* TailwindCSS styling
* Meta + X inspired layout
* Animated gradients & glass cards
* Heart animation + dynamic counters
* Expandable comment section
* Share post link (clipboard API)

---

## 🧠 Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* Express Session
* Method Override
* Socket.IO (Realtime events)
* Cloudinary (Image storage)
* Multer (Upload handling)
* bcrypt (Password hashing)

### Frontend

* EJS Templates
* TailwindCSS
* Vanilla JavaScript (Fetch API)
* Socket.IO client

---

## 📂 Project Structure

```
MiniGram
│── config/
│   ├── db.js
│   ├── cloudinary.js
│   └── multer.js
│
│── models/
│   ├── User.js
│   └── Post.js
│
│── routes/
│   ├── auth.js
│   └── post.js
│
│── views/
│   ├── partials/
│   ├── feed.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   ├── create.ejs
│   └── edit.ejs
│
│── public/
│── app.js
│── package.json
│── .env (ignored)
│── .gitignore
```

---

## ⚙️ Installation & Setup

### 1. Clone Repository

```
git clone https://github.com/yourusername/minigram.git
cd minigram
```

### 2. Install Dependencies

```
npm install
```

### 3. Create `.env`

```
PORT=3000
MONGO_URI=your_mongodb_connection
SESSION_SECRET=your_secret
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_key
CLOUD_API_SECRET=your_cloudinary_secret
```

### 4. Run Server

```
npm run dev
```

Open → [http://localhost:3000](http://localhost:3000)

---

## 🔌 API Endpoints

### Auth

| Method | Route   | Description    |
| ------ | ------- | -------------- |
| POST   | /signup | Create account |
| POST   | /login  | Login          |
| GET    | /logout | Logout         |

### Posts

| Method | Route       | Description |
| ------ | ----------- | ----------- |
| GET    | /feed       | View feed   |
| POST   | /create     | Create post |
| PUT    | /edit/:id   | Update post |
| DELETE | /delete/:id | Delete post |

### Interaction

| Method | Route        | Description |
| ------ | ------------ | ----------- |
| POST   | /like/:id    | Toggle like |
| POST   | /comment/:id | Add comment |

---

## 🧩 Future Improvements

* Notifications (who liked/commented)
* Follow system
* User profiles
* Infinite scrolling
* Post saving/bookmarks
* Direct messaging

---

## 👨‍💻 Author

Built as a full‑stack learning project demonstrating realtime social interactions and modern UI behavior.

---

## 📜 License

This project is for educational and portfolio purposes.
