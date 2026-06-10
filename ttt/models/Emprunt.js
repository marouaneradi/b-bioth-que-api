const mongoose = require('mongoose');

const empruntSchema = new mongoose.Schema({
    NumEmprunt: { type: Number, required: true, unique: true },
    CIN: { type: String, required: true },
    NumLiv: { type: String, required: true },
    Date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Emprunt', empruntSchema);
