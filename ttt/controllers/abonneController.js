const Abonne = require('../models/Abonne');
const Emprunt = require('../models/Emprunt');

// Ajouter un abonné
exports.createAbonne = async (req, res) => {
    try {
        const abonne = new Abonne(req.body);
        await abonne.save();
        res.status(201).json(abonne);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Lister l’ensemble des abonnées
exports.getAllAbonnes = async (req, res) => {
    try {
        const abonnes = await Abonne.find();
        res.status(200).json(abonnes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Afficher les détails d’un abonné en particulier
exports.getAbonneById = async (req, res) => {
    try {
        const abonne = await Abonne.findOne({ CIN: req.params.cin });
        if (!abonne) return res.status(404).json({ message: 'Abonné non trouvé' });
        res.status(200).json(abonne);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Supprimer un abonné
exports.deleteAbonne = async (req, res) => {
    try {
        const abonne = await Abonne.findOneAndDelete({ CIN: req.params.cin });
        if (!abonne) return res.status(404).json({ message: 'Abonné non trouvé' });
        res.status(200).json({ message: 'Abonné supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT /abonne/:cin/emprunts/ - Sous-ressource
exports.updateEmpruntsAbonne = async (req, res) => {
    try {
        // En fonction du besoin, on peut ajouter ou mettre à jour un emprunt par cette route.
        // Ici, un exemple simple de mise à jour des détails d'un emprunt existant.
        res.status(200).json({ message: `Action de mise à jour des emprunts pour l'abonné ${req.params.cin}` });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
