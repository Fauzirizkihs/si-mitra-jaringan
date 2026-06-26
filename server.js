const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 1. KONEKSI DATABASE
const db = mysql.createPool({
    host: 'localhost',
    port: 3307,
    user: 'root',      
    password: '',      
    database: 'si_mitra_jaringan'
});

// 2. API GET DEVICES (READ)
app.get('/api/devices', (req, res) => {
    db.query('SELECT * FROM devices', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// 3. API POST DEVICE (CREATE)
app.post('/api/devices', (req, res) => {
    const { device_name, ip_address, device_type, location } = req.body;
    db.query('INSERT INTO devices (device_name, ip_address, device_type, location, status) VALUES (?, ?, ?, ?, "Online")', 
    [device_name, ip_address, device_type, location], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Perangkat berhasil ditambahkan!' });
    });
});

// 4. API DELETE DEVICE (DELETE)
app.delete('/api/devices/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM devices WHERE device_id = ?', [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Perangkat berhasil dihapus!' });
    });
});

// 5. API PUT SOLARWINDS SIMULATION (UPDATE) <-- PASTIKAN INI DI ATAS APP.LISTEN
app.put('/api/devices/:id/offline', (req, res) => {
    const { id } = req.params;
    db.query('UPDATE devices SET status = "Offline" WHERE device_id = ?', [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Status Perangkat berhasil diupdate menjadi Offline di MySQL!' });
    });
});

// 6. JALANKAN SERVER (INI HARUS DI PALING BAWAH)
app.listen(3000, () => console.log('Server SI-MIJN berjalan di http://localhost:3000'));