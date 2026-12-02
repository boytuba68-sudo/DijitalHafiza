const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Kapsul = require("./Kapsul");

const app = express();

app.use(cors());
app.use(express.json());

// Ana sayfa
app.get("/", (req, res) => {
    res.send("Dijital Hafıza - Akıllı Zaman Kapsülü Sistemi Aktif!");
});

// Kapsül ekleme
app.post("/kapsuller", async (req, res) => {
    try {
        const kapsul = await Kapsul.create(req.body);
        res.status(201).json(kapsul);
    } catch (error) {
        res.status(400).json({ hata: error.message });
    }
});

// Kapsülleri listeleme
app.get("/kapsuller", async (req, res) => {
    try {
        const kapsuller = await Kapsul.find();
        res.json(kapsuller);
    } catch (error) {
        res.status(500).json({ hata: error.message });
    }
});

// Kapsül güncelleme
app.put("/kapsuller/:id", async (req, res) => {
    try {
        const kapsul = await Kapsul.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!kapsul) {
            return res.status(404).json({ hata: "Kapsül bulunamadı" });
        }
        res.json(kapsul);
    } catch (error) {
        res.status(400).json({ hata: error.message });
    }
});

// Kapsül silme
app.delete("/kapsuller/:id", async (req, res) => {
    try {
        const kapsul = await Kapsul.findByIdAndDelete(req.params.id);
        if (!kapsul) {
            return res.status(404).json({ hata: "Kapsül bulunamadı" });
        }
        res.json({ mesaj: "Kapsül başarıyla silindi" });
    } catch (error) {
        res.status(400).json({ hata: error.message });
    }
});

// MongoDB bağlantısı
mongoose.connect("mongodb://127.0.0.1:27017/dijitalhafiza")
    .then(() => {
        console.log("MongoDB bağlantısı başarılı!");
        app.listen(3000, "127.0.0.1", () => {
            console.log("Sunucu http://127.0.0.1:3000 adresinde çalışıyor.");
        });
    })
    .catch((error) => {
        console.error("Bağlantı hatası:", error);
    });