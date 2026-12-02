
const express = require('express');
const connectDatabase = require('./config/db');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HALAMAN UTAMA
app.get('/', (req, res) => {
    res.status(200).json({
        status: "success",
        message: "REST API Komik berhasil berjalan",
        project: "Praktikum 9 - JWT",
        server: "Online"
    });
});

// HEALTH CHECK
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Server berjalan dengan baik"
    });
});

// ROUTING API
app.use('/api', require('./routes/api'));

// MENJALANKAN SERVER
async function startServer() {
    await connectDatabase();

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

startServer();
