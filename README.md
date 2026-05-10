# 🏛️ Traveloop: The Premium Group Travel Architect

Welcome to **Traveloop**! This guide is designed to help you get the project up and running smoothly, even if you're new to the stack. Follow these steps carefully to set up your local development environment.

---

## 🛠️ 1. Prerequisites (The Essentials)

Before you start, make sure you have these installed on your machine:
- **Node.js** (v18 or higher): [Download here](https://nodejs.org/)
- **PostgreSQL**: [Download here](https://www.postgresql.org/download/)
- **Git**: [Download here](https://git-scm.com/)

---

## 🚀 2. Getting Started

### Step A: Clone the Repository
Open your terminal (Command Prompt or PowerShell on Windows) and run:
```bash
git clone <your-repository-link>
cd traveloop
```

### Step B: Database Setup (PostgreSQL)
1. Open your PostgreSQL tool (like **pgAdmin** or **psql**).
2. Create a new database named `traveloop`.
3. Locate the `server/database.sql` file in the project.
4. Copy and execute the SQL code in your database to create the necessary tables (`users`, `cities`, `trips`, `activities`).

---

## 🏗️ 3. Backend Setup (Server)

1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install all dependencies:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a file named `.env` in the `server` folder and add these details:
   ```env
   DATABASE_URL=postgres://your_username:your_password@localhost:5432/traveloop
   JWT_SECRET=your_super_secret_key_here
   PORT=5000
   ```
   *(Replace `your_username` and `your_password` with your actual Postgres credentials)*.

4. **Run Migrations & Seed Data**:
   This will populate the cities (Paris, Kyoto, etc.) for you:
   ```bash
   node add_created_at.js
   node seed.js
   ```

5. **Start the Server**:
   ```bash
   npm run dev
   ```
   *The server should now be running at http://localhost:5000*

---

## 🎨 4. Frontend Setup (Client)

1. Open a **NEW** terminal window and navigate to the client folder:
   ```bash
   cd traveloop/client
   ```
2. Install all dependencies:
   ```bash
   npm install
   ```
3. **Start the Frontend**:
   ```bash
   npm run dev
   ```
   *The app should now be running at http://localhost:5173*

---

## 💡 5. Common Troubleshooting

- **"Port 5000 already in use"**: Make sure you don't have another server running. You can change the PORT in `.env`.
- **Database Connection Failed**: Double-check your `DATABASE_URL` in the server's `.env` file. Ensure PostgreSQL is running.
- **Vite/React Errors**: If you see dependency errors, try deleting the `node_modules` folder and running `npm install` again.

---

## 🌟 6. The User Flow
1. **Signup/Login**: Create an account to start planning.
2. **Dashboard**: Click "+ Plan New Trip" to begin.
3. **Master Planner**: Choose your hotel, food, and daily activities.
4. **Summary**: Finalize your group size and save your trip.
5. **My Journeys**: Manage, edit, or share your saved adventures!

Enjoy exploring the world with **Traveloop**! 🌍✈️
