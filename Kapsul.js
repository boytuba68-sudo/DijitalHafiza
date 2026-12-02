const mongoose = require("mongoose");

const kapsulSchema = new mongoose.Schema({
    baslik: {
        type: String,
        required: true
    },
    mesaj: {
        type: String,
        required: true
    },
    kategori: {
        type: String,
        default: "Kişisel"
    },
    acilmaTarihi: {
        type: Date,
        required: true
    },
    olusturmaTarihi: {
        type: Date,
        default: Date.now
    },
    durum: {
        type: String,
        default: "Kilitli"
    }
});

module.exports = mongoose.model(
    "Kapsul", kapsulSchema, "kapsuller"
);