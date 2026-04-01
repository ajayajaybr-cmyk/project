import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;
const DB_FILE = join(__dirname, 'healthcare_data.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(join(__dirname, 'dist')));

// Database helper functions
const readDatabase = () => {
    try {
        if (fs.existsSync(DB_FILE)) {
            const data = fs.readFileSync(DB_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Error reading database:', error);
    }

    // Return default structure if file doesn't exist or is corrupted
    return {
        patients: [],
        beds: [],
        doctors: [],
        iot_vitals: [],
        risk_predictions: [],
        users: [],
        disease_trends: [],
        cost_forecasts: []
    };
};

const saveDatabase = (data) => {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Error saving database:', error);
        return false;
    }
};

// Generate ID
const generateId = (data, idField) => {
    if (data.length === 0) return 1;
    return Math.max(...data.map(item => item[idField] || 0)) + 1;
};

// Seed Data
const initializeDatabase = () => {
    if (fs.existsSync(DB_FILE)) {
        console.log('Database already exists. Skipping initialization.');
        return;
    }

    console.log('Seeding sample data...');
    const db = {
        patients: [
            { patient_id: 1, patient_name: 'Rajesh Kumar', age: 45, gender: 'Male', blood_group: 'O+', contact_phone: '9876543210', emergency_contact: '9876543211', address: 'Mumbai, Maharashtra', insurance_id: 'INS001', medical_history: 'Diabetes Type 2', allergies: 'Penicillin', current_medications: 'Metformin 500mg', created_at: new Date().toISOString() },
            { patient_id: 2, patient_name: 'Priya Sharma', age: 32, gender: 'Female', blood_group: 'A+', contact_phone: '9876543212', emergency_contact: '9876543213', address: 'Delhi, NCR', insurance_id: 'INS002', medical_history: 'Hypertension', allergies: 'None', current_medications: 'Amlodipine 5mg', created_at: new Date().toISOString() },
            { patient_id: 3, patient_name: 'Amit Patel', age: 58, gender: 'Male', blood_group: 'B+', contact_phone: '9876543214', emergency_contact: '9876543215', address: 'Ahmedabad, Gujarat', insurance_id: 'INS003', medical_history: 'Cardiac History', allergies: 'Sulfa drugs', current_medications: 'Aspirin 75mg', created_at: new Date().toISOString() },
            { patient_id: 4, patient_name: 'Sneha Reddy', age: 28, gender: 'Female', blood_group: 'AB-', contact_phone: '9876543216', emergency_contact: '9876543217', address: 'Hyderabad, Telangana', insurance_id: 'INS004', medical_history: 'None', allergies: 'None', current_medications: 'None', created_at: new Date().toISOString() },
            { patient_id: 5, patient_name: 'Mohammed Ali', age: 62, gender: 'Male', blood_group: 'O-', contact_phone: '9876543218', emergency_contact: '9876543219', address: 'Chennai, Tamil Nadu', insurance_id: 'INS005', medical_history: 'COPD, Diabetes', allergies: 'Aspirin', current_medications: 'Insulin, Inhaler', created_at: new Date().toISOString() },
            { patient_id: 6, patient_name: 'Lakshmi Nair', age: 41, gender: 'Female', blood_group: 'A-', contact_phone: '9876543220', emergency_contact: '9876543221', address: 'Kochi, Kerala', insurance_id: 'INS006', medical_history: 'Thyroid disorder', allergies: 'Iodine', current_medications: 'Levothyroxine', created_at: new Date().toISOString() },
            { patient_id: 7, patient_name: 'Vikram Singh', age: 55, gender: 'Male', blood_group: 'B-', contact_phone: '9876543222', emergency_contact: '9876543223', address: 'Jaipur, Rajasthan', insurance_id: 'INS007', medical_history: 'Arthritis', allergies: 'None', current_medications: 'Ibuprofen', created_at: new Date().toISOString() },
            { patient_id: 8, patient_name: 'Ananya Iyer', age: 35, gender: 'Female', blood_group: 'AB+', contact_phone: '9876543224', emergency_contact: '9876543225', address: 'Bangalore, Karnataka', insurance_id: 'INS008', medical_history: 'Migraine', allergies: 'Latex', current_medications: 'Sumatriptan', created_at: new Date().toISOString() }
        ],
        beds: [],
        doctors: [
            { doctor_id: 1, name: 'Dr. Arun Mehta', specialization: 'Cardiology', department: 'Cardiology', experience_years: 15, contact_phone: '9800000001', email: 'arun.mehta@hospital.com', patients_treated: 245, success_rate: 97.5, avg_treatment_time: 4.2, is_available: 1 },
            { doctor_id: 2, name: 'Dr. Sunita Verma', specialization: 'Neurology', department: 'Neurology', experience_years: 12, contact_phone: '9800000002', email: 'sunita.verma@hospital.com', patients_treated: 198, success_rate: 96.8, avg_treatment_time: 5.1, is_available: 1 },
            { doctor_id: 3, name: 'Dr. Ravi Shankar', specialization: 'Orthopedics', department: 'Orthopedics', experience_years: 20, contact_phone: '9800000003', email: 'ravi.shankar@hospital.com', patients_treated: 312, success_rate: 98.2, avg_treatment_time: 3.8, is_available: 1 },
            { doctor_id: 4, name: 'Dr. Kavitha Rao', specialization: 'Oncology', department: 'Oncology', experience_years: 18, contact_phone: '9800000004', email: 'kavitha.rao@hospital.com', patients_treated: 156, success_rate: 94.5, avg_treatment_time: 6.5, is_available: 1 }
        ],
        iot_vitals: [],
        risk_predictions: [],
        users: [
            { user_id: 1, username: 'admin', password_hash: 'admin123', full_name: 'System Administrator', role: 'admin', department: 'Administration', email: 'admin@hospital.com', is_active: 1, created_at: new Date().toISOString() },
            { user_id: 2, username: 'doctor', password_hash: 'doctor123', full_name: 'Dr. Arun Mehta', role: 'doctor', department: 'Cardiology', email: 'arun.mehta@hospital.com', is_active: 1, created_at: new Date().toISOString() }
        ],
        disease_trends: [],
        cost_forecasts: []
    };

    // Generate beds
    const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Oncology', 'Pediatrics', 'ICU', 'Emergency'];
    const wards = ['A', 'B', 'C', 'D'];
    const bedTypes = ['General', 'Semi-Private', 'Private', 'ICU', 'CCU'];

    for (let i = 1; i <= 50; i++) {
        const dept = departments[Math.floor(Math.random() * departments.length)];
        const ward = wards[Math.floor(Math.random() * wards.length)];
        const bedType = bedTypes[Math.floor(Math.random() * bedTypes.length)];
        const isOccupied = Math.random() > 0.4 ? 1 : 0;
        const patientId = isOccupied ? Math.floor(Math.random() * 8) + 1 : null;

        db.beds.push({
            bed_id: i,
            bed_number: `${ward}${i.toString().padStart(3, '0')}`,
            ward: `Ward ${ward}`,
            department: dept,
            bed_type: bedType,
            is_occupied: isOccupied,
            patient_id: patientId,
            admission_date: isOccupied ? new Date().toISOString().split('T')[0] : null,
            expected_discharge: isOccupied ? new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0] : null
        });
    }

    // Generate vitals
    let vitalIdCounter = 1;
    for (let patientId = 1; patientId <= 8; patientId++) {
        for (let j = 0; j < 5; j++) {
            db.iot_vitals.push({
                vital_id: vitalIdCounter++,
                patient_id: patientId,
                timestamp: new Date(Date.now() - j * 3600000).toISOString(),
                heart_rate: 60 + Math.floor(Math.random() * 40),
                blood_pressure_systolic: 100 + Math.floor(Math.random() * 50),
                blood_pressure_diastolic: 60 + Math.floor(Math.random() * 30),
                oxygen_saturation: +(94 + Math.random() * 6).toFixed(1),
                temperature: +(36 + Math.random() * 2.5).toFixed(1),
                respiratory_rate: 12 + Math.floor(Math.random() * 10),
                glucose_level: +(70 + Math.random() * 80).toFixed(1),
                device_id: `DEVICE_${patientId}`
            });
        }
    }

    // Generate risks
    let riskIdCounter = 1;
    const riskTypes = ['readmission', 'sepsis', 'cardiac_event', 'fall_risk'];
    for (let patientId = 1; patientId <= 8; patientId++) {
        for (const riskType of riskTypes) {
            const score = Math.random() * 100;
            const level = score > 70 ? 'high' : score > 40 ? 'medium' : 'low';
            db.risk_predictions.push({
                prediction_id: riskIdCounter++,
                patient_id: patientId,
                prediction_type: riskType,
                risk_score: +score.toFixed(1),
                risk_level: level,
                factors: JSON.stringify(['age', 'history', 'vitals']),
                recommendation: 'AI-generated recommendation',
                created_at: new Date().toISOString()
            });
        }
    }

    saveDatabase(db);
    console.log('Sample data seeded successfully!');
};

initializeDatabase();

// =============== API ROUTES ===============

// Auth
app.post('/api/auth/login', (req, res) => {
    try {
        const { username, password } = req.body;
        const db = readDatabase();
        const user = db.users.find(u => u.username === username && u.password_hash === password && u.is_active === 1);

        if (user) {
            user.last_login = new Date().toISOString();
            saveDatabase(db);
            // Hide password
            const { password_hash, ...safeUser } = user;
            res.json({ success: true, user: safeUser });
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Dashboard Summary
app.get('/api/dashboard/summary', (req, res) => {
    try {
        const db = readDatabase();
        const { patients, beds, doctors, risk_predictions, iot_vitals } = db;

        const occupiedBeds = beds.filter(b => b.is_occupied === 1).length;
        const availableDoctors = doctors.filter(d => d.is_available === 1).length;

        const riskStats = [];
        ['high', 'medium', 'low'].forEach(level => {
            riskStats.push({ risk_level: level, count: risk_predictions.filter(r => r.risk_level === level).length });
        });

        // Recent vitals
        const recentVitals = iot_vitals
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 10)
            .map(v => {
                const p = patients.find(pat => pat.patient_id === v.patient_id);
                return { ...v, patient_name: p ? p.patient_name : 'Unknown' };
            });

        res.json({
            patients: { total: patients.length },
            beds: {
                total: beds.length,
                occupied: occupiedBeds,
                available: beds.length - occupiedBeds,
                occupancy_rate: beds.length ? ((occupiedBeds / beds.length) * 100).toFixed(1) : 0
            },
            doctors: { total: doctors.length, available: availableDoctors },
            riskDistribution: riskStats,
            recentVitals,
            costSummary: { total_cost: 0, avg_cost: 0 }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Patients
app.get('/api/patients', (req, res) => {
    try {
        const { search } = req.query;
        const db = readDatabase();
        let { patients, risk_predictions } = db;

        if (search) {
            const q = search.toLowerCase();
            patients = patients.filter(p =>
                (p.patient_name && p.patient_name.toLowerCase().includes(q)) ||
                (p.insurance_id && p.insurance_id.toLowerCase().includes(q))
            );
        }

        const patientsWithRisk = patients.map(p => {
            const pRisks = risk_predictions.filter(r => r.patient_id === p.patient_id && r.prediction_type === 'readmission');
            const latestRisk = pRisks.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
            return {
                ...p,
                readmission_risk: latestRisk ? latestRisk.risk_score : null,
                risk_level: latestRisk ? latestRisk.risk_level : null
            };
        });

        res.json(patientsWithRisk.reverse());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/patients/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const db = readDatabase();
        const patient = db.patients.find(p => p.patient_id === id);

        if (!patient) return res.status(404).json({ error: 'Patient not found' });

        const vitals = db.iot_vitals
            .filter(v => v.patient_id === id)
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 20);

        const risks = db.risk_predictions
            .filter(r => r.patient_id === id)
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        const bed = db.beds.find(b => b.patient_id === id);

        res.json({ ...patient, vitals, risks, bed });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/patients', (req, res) => {
    try {
        const db = readDatabase();
        const newPatient = {
            patient_id: generateId(db.patients, 'patient_id'),
            ...req.body,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };
        db.patients.push(newPatient);
        saveDatabase(db);
        res.json({ id: newPatient.patient_id, message: 'Patient added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/patients/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const db = readDatabase();
        const index = db.patients.findIndex(p => p.patient_id === id);

        if (index === -1) return res.status(404).json({ error: 'Patient not found' });

        db.patients[index] = { ...db.patients[index], ...req.body, updated_at: new Date().toISOString() };
        saveDatabase(db);
        res.json({ message: 'Patient updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/patients/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const db = readDatabase();
        const initialLength = db.patients.length;
        db.patients = db.patients.filter(p => p.patient_id !== id);

        if (db.patients.length === initialLength) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        // Cascade delete: release beds
        db.beds = db.beds.map(b =>
            b.patient_id === id
                ? { ...b, is_occupied: 0, patient_id: null, admission_date: null, expected_discharge: null }
                : b
        );

        saveDatabase(db);
        res.json({ message: 'Patient deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Beds
app.get('/api/beds', (req, res) => {
    try {
        const { department, available } = req.query;
        const db = readDatabase();
        let beds = db.beds;

        if (department) beds = beds.filter(b => b.department === department);
        if (available === 'true') beds = beds.filter(b => b.is_occupied === 0 || b.is_occupied === '0');

        const bedsExpanded = beds.map(b => {
            const p = db.patients.find(pat => pat.patient_id === b.patient_id);
            return { ...b, patient_name: p ? p.patient_name : null };
        });

        res.json(bedsExpanded.sort((a, b) => a.bed_number.localeCompare(b.bed_number)));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/beds/summary', (req, res) => {
    try {
        const db = readDatabase();
        const deptMap = {};

        db.beds.forEach(b => {
            if (!deptMap[b.department]) {
                deptMap[b.department] = { department: b.department, total: 0, occupied: 0 };
            }
            deptMap[b.department].total++;
            if (b.is_occupied === 1) deptMap[b.department].occupied++;
        });

        const summary = Object.values(deptMap).map(d => ({
            department: d.department,
            total_beds: d.total,
            occupied: d.occupied,
            available: d.total - d.occupied,
            occupancy_rate: ((d.occupied / d.total) * 100).toFixed(1)
        })).sort((a, b) => b.occupancy_rate - a.occupancy_rate);

        res.json(summary);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/beds/:id/assign', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { patient_id, expected_discharge } = req.body;
        const db = readDatabase();
        const index = db.beds.findIndex(b => b.bed_id === id);

        if (index === -1) return res.status(404).json({ error: 'Bed not found' });

        db.beds[index] = {
            ...db.beds[index],
            is_occupied: 1,
            patient_id,
            admission_date: new Date().toISOString().split('T')[0],
            expected_discharge
        };
        saveDatabase(db);
        res.json({ message: 'Bed assigned successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/beds/:id/release', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const db = readDatabase();
        const index = db.beds.findIndex(b => b.bed_id === id);

        if (index === -1) return res.status(404).json({ error: 'Bed not found' });

        db.beds[index] = {
            ...db.beds[index],
            is_occupied: 0,
            patient_id: null,
            admission_date: null,
            expected_discharge: null
        };
        saveDatabase(db);
        res.json({ message: 'Bed released successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/beds', (req, res) => {
    try {
        const db = readDatabase();
        const { bed_number, ward, department, bed_type } = req.body;

        if (db.beds.find(b => b.bed_number === bed_number)) {
            return res.status(400).json({ error: 'Bed number already exists' });
        }

        const newBed = {
            bed_id: generateId(db.beds, 'bed_id'),
            bed_number,
            ward,
            department,
            bed_type,
            is_occupied: 0,
            patient_id: null,
            admission_date: null,
            expected_discharge: null
        };

        db.beds.push(newBed);
        saveDatabase(db);
        res.json({ message: 'Bed added successfully', id: newBed.bed_id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/beds/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const db = readDatabase();
        const initialLength = db.beds.length;
        db.beds = db.beds.filter(b => b.bed_id !== id);

        if (db.beds.length === initialLength) {
            return res.status(404).json({ error: 'Bed not found' });
        }

        saveDatabase(db);
        res.json({ message: 'Bed deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Risks
app.get('/api/risks/predictions', (req, res) => {
    try {
        const db = readDatabase();
        const risksExpanded = db.risk_predictions.map(r => {
            const p = db.patients.find(pat => pat.patient_id === r.patient_id);
            return { ...r, patient_name: p ? p.patient_name : 'Unknown', age: p ? p.age : null };
        });

        res.json(risksExpanded.sort((a, b) => b.risk_score - a.risk_score));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/risks/high-risk-patients', (req, res) => {
    try {
        const db = readDatabase();
        const highRiskPatients = [];
        const seenPatients = new Set();

        db.risk_predictions
            .filter(r => r.risk_level === 'high')
            .sort((a, b) => b.risk_score - a.risk_score)
            .forEach(r => {
                if (!seenPatients.has(r.patient_id)) {
                    seenPatients.add(r.patient_id);
                    const p = db.patients.find(pat => pat.patient_id === r.patient_id);
                    if (p) {
                        highRiskPatients.push({
                            ...p,
                            max_risk_score: r.risk_score,
                            prediction_type: r.prediction_type,
                            recommendation: r.recommendation
                        });
                    }
                }
            });

        res.json(highRiskPatients);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/risks/calculate/:patientId', (req, res) => {
    try {
        const patientId = parseInt(req.params.patientId);
        const db = readDatabase();
        const patient = db.patients.find(p => p.patient_id === patientId);

        if (!patient) return res.status(404).json({ error: 'Patient not found' });

        const latestVitals = db.iot_vitals
            .filter(v => v.patient_id === patientId)
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];

        // AI logic simulation
        const calculateRisk = (type) => {
            let baseScore = Math.random() * 30;
            if (patient.age > 60) baseScore += 20;
            if (patient.medical_history && patient.medical_history.includes('Diabetes')) baseScore += 15;
            if (latestVitals && latestVitals.oxygen_saturation < 95) baseScore += 25;
            return Math.min(100, baseScore);
        };

        const riskTypes = ['readmission', 'sepsis', 'cardiac_event', 'fall_risk'];
        const predictions = [];

        for (const type of riskTypes) {
            const score = calculateRisk(type);
            const level = score > 70 ? 'high' : score > 40 ? 'medium' : 'low';

            const newRisk = {
                prediction_id: generateId(db.risk_predictions, 'prediction_id'),
                patient_id: patientId,
                prediction_type: type,
                risk_score: +score.toFixed(1),
                risk_level: level,
                factors: JSON.stringify(['AI Calculation']),
                recommendation: 'Auto-generated recommendation',
                created_at: new Date().toISOString()
            };
            db.risk_predictions.push(newRisk);
            predictions.push({
                type,
                score: newRisk.risk_score,
                level: newRisk.risk_level,
                factors: ['AI Calculation'],
                recommendation: newRisk.recommendation
            });
        }

        saveDatabase(db);
        res.json({ patient_id: patientId, predictions });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/risks/manual', (req, res) => {
    try {
        const { patient_id, prediction_type, risk_score, risk_level, recommendation } = req.body;
        const db = readDatabase();

        const newRisk = {
            prediction_id: generateId(db.risk_predictions, 'prediction_id'),
            patient_id,
            prediction_type,
            risk_score,
            risk_level,
            factors: JSON.stringify(['Manual']),
            recommendation,
            created_at: new Date().toISOString()
        };

        db.risk_predictions.push(newRisk);
        saveDatabase(db);
        res.json({ message: 'Risk assessment saved successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/risks/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const db = readDatabase();
        const initialLength = db.risk_predictions.length;
        db.risk_predictions = db.risk_predictions.filter(r => r.prediction_id !== id);

        if (db.risk_predictions.length === initialLength) {
            return res.status(404).json({ error: 'Risk prediction not found' });
        }

        saveDatabase(db);
        res.json({ message: 'Risk prediction deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Doctors
app.get('/api/doctors', (req, res) => {
    try {
        const { department, available } = req.query;
        const db = readDatabase();
        let doctors = db.doctors;

        if (department) doctors = doctors.filter(d => d.department === department);
        if (available === 'true') doctors = doctors.filter(d => d.is_available === 1);

        res.json(doctors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Vitals Realtime
app.get('/api/vitals/realtime', (req, res) => {
    try {
        const db = readDatabase();
        const latestVitals = {};

        db.iot_vitals.forEach(v => {
            if (!latestVitals[v.patient_id] || new Date(v.timestamp) > new Date(latestVitals[v.patient_id].timestamp)) {
                latestVitals[v.patient_id] = v;
            }
        });

        const result = Object.values(latestVitals).map(v => {
            const p = db.patients.find(pat => pat.patient_id === v.patient_id);
            return {
                ...v,
                patient_name: p ? p.patient_name : 'Unknown',
                age: p ? p.age : null,
                blood_group: p ? p.blood_group : null
            };
        });

        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Vitals History for a specific patient
app.get('/api/vitals/:patientId/history', (req, res) => {
    try {
        const patientId = parseInt(req.params.patientId);
        const { limit = 20 } = req.query;
        const db = readDatabase();

        const patientVitals = db.iot_vitals
            .filter(v => v.patient_id === patientId)
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, parseInt(limit));

        res.json(patientVitals);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Discharge Recommendations
app.get('/api/discharge/recommendations', (req, res) => {
    try {
        const db = readDatabase();
        const admittedPatients = db.beds
            .filter(b => b.is_occupied === 1 && b.patient_id)
            .map(b => {
                const p = db.patients.find(pat => pat.patient_id === b.patient_id);
                return { ...b, ...p };
            });

        const candidates = admittedPatients.map(p => {
            const pRisks = db.risk_predictions
                .filter(r => r.patient_id === p.patient_id && r.prediction_type === 'readmission');
            const latestRisk = pRisks.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
            const riskScore = latestRisk ? latestRisk.risk_score : 0;

            // Calculate LOS (Length of Stay)
            const admissionDate = new Date(p.admission_date);
            const today = new Date();
            const daysAdmitted = Math.floor((today - admissionDate) / (1000 * 60 * 60 * 24));

            // Get latest vitals
            const pVitals = db.iot_vitals
                .filter(v => v.patient_id === p.patient_id)
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
            const isStable = pVitals && pVitals.heart_rate < 100 && pVitals.oxygen_saturation > 95 && pVitals.temperature < 37.5;

            if (riskScore < 30 && isStable && daysAdmitted >= 2) {
                return {
                    patient_id: p.patient_id,
                    patient_name: p.patient_name,
                    bed_number: p.bed_number,
                    department: p.department,
                    admission_date: p.admission_date,
                    days_admitted: daysAdmitted,
                    readmission_risk: riskScore,
                    savings_potential: (5 - daysAdmitted) * 2000
                };
            }
            return null;
        }).filter(item => item !== null);

        res.json(candidates);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Search
app.get('/api/search', (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.json({ patients: [], doctors: [], beds: [] });

        const db = readDatabase();
        const terms = q.toLowerCase();

        const patients = db.patients
            .filter(p => p.patient_name.toLowerCase().includes(terms))
            .slice(0, 5);

        const doctors = db.doctors
            .filter(d => d.name.toLowerCase().includes(terms))
            .slice(0, 5);

        res.json({ patients, doctors, beds: [] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Generic CRUD for all tables
app.post('/api/:tableName', (req, res) => {
    try {
        const { tableName } = req.params;
        const db = readDatabase();
        if (!db.hasOwnProperty(tableName)) {
            return res.status(404).json({ error: 'Table not found' });
        }

        const idField = tableName === 'patients' ? 'patient_id' :
                        tableName === 'beds' ? 'bed_id' :
                        tableName === 'doctors' ? 'doctor_id' :
                        tableName === 'iot_vitals' ? 'vital_id' :
                        tableName === 'risk_predictions' ? 'prediction_id' :
                        tableName === 'users' ? 'user_id' : 'id';

        const newItem = {
            [idField]: generateId(db[tableName], idField),
            ...req.body,
            created_at: new Date().toISOString()
        };

        db[tableName].push(newItem);
        saveDatabase(db);
        res.json({ success: true, id: newItem[idField], message: 'Record added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/:tableName/:id', (req, res) => {
    try {
        const { tableName, id } = req.params;
        const targetId = parseInt(id);
        const db = readDatabase();
        
        if (!db.hasOwnProperty(tableName)) {
            return res.status(404).json({ error: 'Table not found' });
        }

        const idField = tableName === 'patients' ? 'patient_id' :
                        tableName === 'beds' ? 'bed_id' :
                        tableName === 'doctors' ? 'doctor_id' :
                        tableName === 'iot_vitals' ? 'vital_id' :
                        tableName === 'risk_predictions' ? 'prediction_id' :
                        tableName === 'users' ? 'user_id' : 'id';

        const index = db[tableName].findIndex(item => item[idField] === targetId);

        if (index === -1) {
            return res.status(404).json({ error: 'Record not found' });
        }

        db[tableName][index] = { 
            ...db[tableName][index], 
            ...req.body, 
            updated_at: new Date().toISOString() 
        };
        
        saveDatabase(db);
        res.json({ success: true, message: 'Record updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/:tableName/:id', (req, res) => {
    try {
        const { tableName, id } = req.params;
        const targetId = parseInt(id);
        const db = readDatabase();

        if (!db.hasOwnProperty(tableName)) {
            return res.status(404).json({ error: 'Table not found' });
        }

        const idField = tableName === 'patients' ? 'patient_id' :
                        tableName === 'beds' ? 'bed_id' :
                        tableName === 'doctors' ? 'doctor_id' :
                        tableName === 'iot_vitals' ? 'vital_id' :
                        tableName === 'risk_predictions' ? 'prediction_id' :
                        tableName === 'users' ? 'user_id' : 'id';

        const initialLength = db[tableName].length;
        db[tableName] = db[tableName].filter(item => item[idField] !== targetId);

        if (db[tableName].length === initialLength) {
            return res.status(404).json({ error: 'Record not found' });
        }

        // Cascade delete logic for patients
        if (tableName === 'patients') {
            db.beds = db.beds.map(b =>
                b.patient_id === targetId
                    ? { ...b, is_occupied: 0, patient_id: null, admission_date: null, expected_discharge: null }
                    : b
            );
        }

        saveDatabase(db);
        res.json({ success: true, message: 'Record deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin endpoint to export database
app.get('/api/admin/export', (req, res) => {
    try {
        const db = readDatabase();
        res.setHeader('Content-disposition', `attachment; filename=healthcare_backup_${new Date().toISOString().split('T')[0]}.json`);
        res.setHeader('Content-type', 'application/json');
        res.write(JSON.stringify(db, null, 2));
        res.end();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin endpoint to reset database
app.post('/api/admin/reset', (req, res) => {
    try {
        if (fs.existsSync(DB_FILE)) {
            fs.unlinkSync(DB_FILE);
        }
        initializeDatabase();
        res.json({ success: true, message: 'Database reset to default successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin endpoint to get all raw data
app.get('/api/admin/raw-data', (req, res) => {
    try {
        const db = readDatabase();
        res.json(db);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin endpoint to update specific table data (bulk)
app.put('/api/admin/tables/:tableName', (req, res) => {
    try {
        const { tableName } = req.params;
        const { data } = req.body;

        const db = readDatabase();
        if (!db.hasOwnProperty(tableName)) {
            return res.status(404).json({ error: 'Table not found' });
        }

        db[tableName] = data;
        saveDatabase(db);
        res.json({ message: `Table ${tableName} updated successfully` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Catch-all route for SPA
app.get('*', (req, res) => {
    res.sendFile(join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📊 Database file: ${DB_FILE}`);
    console.log(`🔥 Using JSON-based storage (no XLSX dependency)`);
});
