# 🏥 Healthcare Data Storage using bigquery

A modern, full-stack healthcare analytics platform with AI-powered risk predictions, real-time monitoring, and comprehensive patient care management.

## 🚀 Quick Start

### Installation & Run
```bash
# Install dependencies
npm install

# Start the application
npm run dev
```

### Access
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000

### Login Credentials
- **Username:** `admin`
- **Password:** `admin123`

## ✨ Features

- **Patient Management** - Complete patient records and medical history
- **Bed Management** - Real-time bed allocation and occupancy tracking
- **Vitals Monitoring** - IoT device integration for continuous monitoring
- **Risk Predictions** - AI-powered risk assessments
- **Discharge Optimization** - Smart discharge recommendations
- **Disease Analytics** - Trend analysis and insights
- **Data Administration** - Backend data management interface

## 💾 Data Storage

The application uses **JSON-based storage** (`healthcare_data.json`) with automatic data seeding on first run.

### Managing Data

#### CLI Tool
```bash
# View statistics
node manage_data.js stats

# Create backup
node manage_data.js backup

# View table data
node manage_data.js view patients 20

# Export to CSV
node manage_data.js export patients

# Show all commands
node manage_data.js help
```

#### Manual Editing
1. Stop the server (Ctrl+C)
2. Edit `healthcare_data.json` with any text editor
3. Verify JSON syntax is valid
4. Restart: `npm run dev`

## 📡 Key API Endpoints

- Auth: `POST /api/auth/login`
- Dashboard: `GET /api/dashboard/summary`
- Patients: `GET /api/patients`, `POST /api/patients`, `PUT /api/patients/:id`, `DELETE /api/patients/:id`
- Beds: `GET /api/beds`, `PUT /api/beds/:id/assign`, `PUT /api/beds/:id/release`
- Risks: `GET /api/risks/predictions`, `POST /api/risks/calculate/:patientId`
- Vitals: `GET /api/vitals/realtime`, `GET /api/vitals/:patientId/history`
- Discharge: `GET /api/discharge/recommendations`
- Admin: `GET /api/admin/raw-data`

## 🛠️ Tech Stack

- **Frontend:** React + Vite, TailwindCSS, Framer Motion, Recharts
- **Backend:** Express.js, JSON-based storage
- **Features:** Real-time updates, AI predictions, responsive design

## 📁 Project Structure

```
HealthCare data storage/
├── src/
│   ├── components/       # React components
│   ├── App.jsx
│   └── index.css
├── server.js             # Express backend
├── manage_data.js        # CLI data management tool
├── healthcare_data.json  # JSON database
└── package.json
```

## 🔧 Production Build

```bash
# Build frontend
npm run build

# Start production server
npm start
```

## 🆘 Troubleshooting

### Server won't start
```bash
# Kill existing processes
pkill -f "node server.js"

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try again
npm run dev
```

### Data issues
```bash
# Create backup first
node manage_data.js backup

# Restore from backup
node manage_data.js list-backups
node manage_data.js restore <backup_filename>
```

### Login not working
- Ensure server is running on port 3000
- Check browser console for errors
- Verify credentials: `admin` / `admin123`

## 📄 License

This project is for educational and development purposes.

---

**Built for better healthcare management** 🏥
