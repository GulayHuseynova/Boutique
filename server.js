const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Frontend (index.html) faylını birbaşa server üzərindən açmaq üçün
app.use(express.static(__dirname));

// PostgreSQL ilə əlaqə tənzimləmələri
const pool = new Pool({
    user: 'postgres',          
    host: 'localhost',
    database: 'testdb',        
    password: 'gulay', 
    port: 5432,
});
/*
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        // Zəif kod (Hücum üçün)
        const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
        console.log("İcra olunan SQL:", query); 
        
        const result = await pool.query(query);

        if (result.rows.length > 0) {
            res.json({ success: true, message: 'Giriş uğurludur!' });
        } else {
            res.json({ success: false, message: 'İstifadəçi adı və ya şifrə səhvdir.' });
        }
    } catch (err) {
    
        console.error("!!! SQL XƏTASI BAŞ VERDİ !!!:", err.message);
        
        // Frontend-in "Yoxlanılır"da qalmaması üçün xəta cavabı qaytarırıq
        res.status(500).json({ success: false, message: 'Serverdə SQL xətası yarandı!' });
    }
});*/
/*app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
       
        const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
        console.log("İcra olunan SQL:", query); // 
        
        const result = await pool.query(query); // Parametr yoxdur ($1, $2 yoxdur)

        if (result.rows.length > 0) {
            res.json({ success: true, message: 'Sistemə sızıldı! (SQL Injection)' });
        } else {
            res.json({ success: false, message: 'Uğursuz giriş.' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server xətası!' });
    }
});*/
// Login marşrutu (Route)
/*app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const result = await pool.query(
            'SELECT * FROM users WHERE username = $1 AND password = $2',
            [username, password]
        );

        if (result.rows.length > 0) {
            res.json({ success: true, message: 'Sistemə uğurla daxil oldunuz!' });
        } else {
            res.json({ success: false, message: 'İstifadəçi adı və ya şifrə səhvdir!' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Serverdə xəta baş verdi!' });
    }
});*/
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        // Zəif kod (Hücum üçün)
        const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
        console.log("İcra olunan SQL:", query); 
        
        const result = await pool.query(query);

        if (result.rows.length > 0) {
            res.json({ success: true, message: 'Giriş uğurludur!' });
        } else {
            res.json({ success: false, message: 'İstifadəçi adı və ya şifrə səhvdir.' });
        }
    } catch (err) {
        // BAX BU SƏTİR ÇOX VACİBDİR:
        console.error("!!! SQL XƏTASI BAŞ VERDİ !!!:", err.message);
        
        // Frontend-in "Yoxlanılır"da qalmaması üçün xəta cavabı qaytarırıq
        res.status(500).json({ success: false, message: 'Serverdə SQL xətası yarandı!' });
    }
});

// Serverin dinlədiyi port
app.listen(3000, () => {
    console.log('Server işləyir: http://localhost:3000');
});
// server.js daxilində
const path = require('path');

// Dashboard səhifəsini göstərmək üçün
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});