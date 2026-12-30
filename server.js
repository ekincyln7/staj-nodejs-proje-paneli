const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// JSON verilerini okuyabilmek ve public klasörünü açmak için
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Geçici veritabanı (bellekte tutulan liste)
let projeler = [
    { id: 1, baslik: "ASP.NET Core Görev Paneli", teknoloji: "ASP.NET", durum: "Kodlandı" },
    { id: 2, baslik: "Node.js + Express Portföy API", teknoloji: "Node.js", durum: "Çalışıyor" },
    { id: 3, baslik: "Örnek CV İncelenip AI ile Yapılacak", teknoloji: "CV", durum: "Bekliyor" }
];
let sonId = 3;

// 1. Tüm projeleri getir (GET)
app.get('/api/projeler', (req, res) => {
    res.json(projeler);
});

// 2. Yeni proje ekle (POST)
app.post('/api/projeler', (req, res) => {
    const { baslik, teknoloji } = req.body;
    if (!baslik || baslik.trim() === '') {
        return res.status(400).json({ mesaj: 'Başlık boş olamaz!' });
    }
    sonId++;
    const yeniProje = {
        id: sonId,
        baslik: baslik.trim(),
        teknoloji: teknoloji || 'Genel',
        durum: 'Bekliyor'
    };
    projeler.push(yeniProje);
    res.status(201).json(yeniProje);
});

// 3. Durum değiştir (PUT)
app.put('/api/projeler/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const proje = projeler.find(p => p.id === id);
    if (!proje) return res.status(404).json({ mesaj: 'Bulunamadı' });

    proje.durum = proje.durum === 'Tamamlandı' ? 'Bekliyor' : 'Tamamlandı';
    res.json(proje);
});

// 4. Proje sil (DELETE)
app.delete('/api/projeler/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const oncekiUzunluk = projeler.length;
    projeler = projeler.filter(p => p.id !== id);
    if (projeler.length === oncekiUzunluk) {
        return res.status(404).json({ mesaj: 'Bulunamadı' });
    }
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});