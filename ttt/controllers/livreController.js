const Livre = require('../models/Livre');
const Emprunt = require('../models/Emprunt');

// Créer un livre (Utile pour alimenter la base)
exports.createLivre = async (req, res) => {
    try {
        const livre = new Livre(req.body);
        await livre.save();
        res.status(201).json(livre);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET /Livre/:code/emprunts/ - Sous-ressource
exports.getEmpruntsByLivre = async (req, res) => {
    try {
        const emprunts = await Emprunt.find({ NumLiv: req.params.code });
        res.status(200).json(emprunts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
