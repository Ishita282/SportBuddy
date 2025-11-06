# Sports Buddy

## 🏀 Project Overview
Sports Buddy allows users to post, view, and manage nearby sports events.
Admins can manage sports categories, cities, and areas.

---

## 🧩 Modules
### 1. User
- Register / Login (Firebase)
- Add / Update / Delete sports events

### 2. Admin
- Login (admin@sports.com / admin123)
- Add / Update Category, City, Area
- Delete any sport

---

## ⚙️ Technology Stack
- HTML, CSS, JavaScript
- Firebase Realtime Database
- Firebase Authentication

---

## 🚀 Steps to Run
1. Create a Firebase project on [Firebase Console](https://console.firebase.google.com/).
2. Replace your Firebase configuration inside `firebase-config.js`.
3. Run the project by opening `index.html` or `admin.html` in your browser.
4. To host, use Firebase Hosting (optional).

---

## 🧪 Test Cases
| Function | Expected Output |
|-----------|----------------|
| Register | Creates new user |
| Login | Redirects to user dashboard |
| Add Sport | Adds event under logged user |
| Delete Sport | Removes event |
| Admin Login | Shows admin panel |
| Add City / Category / Area | Adds to database |

---

## 🧠 Optimization Notes
- Firebase data stored in structured format.
- Modular JS (separate files for user/admin).
- Realtime updates using Firebase listeners.
- Console logs for every action (simple logging).

---

## 🪵 Logging
- Each major action logs a message in the console.
