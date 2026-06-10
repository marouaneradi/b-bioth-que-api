const Emprunt = require('../models/Emprunt');
const Abonne = require('../models/Abonne');
const Livre = require('../models/Livre');

// Effectuer un emprunt
exports.createEmprunt = async (req, res) => {
    try {
        const { NumEmprunt, CIN, NumLiv } = req.body;
        
        // Optionnel : Vérifier l'existence du livre et sa disponibilité
        const livre = await Livre.findOne({ NumLivre: NumLiv });
        if (!livre || livre.NbrExemplaire <= 0) {
            return res.status(400).json({ message: 'Livre non disponible ou inexistant' });
        }

        const nouvelEmprunt = new Emprunt({ NumEmprunt, CIN, NumLiv });
        await nouvelEmprunt.save();

        // Mettre à jour le nombre d'exemplaires du livre
        livre.NbrExemplaire -= 1;
        await livre.save();

        res.status(201).json(nouvelEmprunt);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Lister l’ensemble des Emprunt classé par date
exports.getAllEmprunts = async (req, res) => {
    try {
        const emprunts = await Emprunt.find().sort({ Date: -1 }); // -1 pour trier de la plus récente à la plus ancienne
        res.status(200).json(emprunts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Récupérer les détails d’un emprunt en particulier (information de l’abonné et de livre)
exports.getEmpruntById = async (req, res) => {
    try {
        const emprunt = await Emprunt.findOne({ NumEmprunt: req.params.numero });
        if (!emprunt) {
            return res.status(404).json({ message: 'Emprunt non trouvé' });
        }
        
        // Récupérer manuellement les infos de l'abonné et du livre (vu qu'on utilise des Strings et non ObjectId)
        const abonne = await Abonne.findOne({ CIN: emprunt.CIN });
        const livre = await Livre.findOne({ NumLivre: emprunt.NumLiv });

        res.status(200).json({
            emprunt,
            abonne,
            livre
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Mettre à jour un emprunt (PUT)
exports.updateEmprunt = async (req, res) => {
    try {
        const emprunt = await Emprunt.findOneAndUpdate(
            { NumEmprunt: req.params.numero },
            req.body,
            { new: true }
        );
        if (!emprunt) return res.status(404).json({ message: 'Emprunt non trouvé' });
        res.status(200).json(emprunt);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Supprimer un Emprunt
exports.deleteEmprunt = async (req, res) => {
    try {
        const emprunt = await Emprunt.findOneAndDelete({ NumEmprunt: req.params.numero });
        if (!emprunt) return res.status(404).json({ message: 'Emprunt non trouvé' });
        
        // Optionnel : rajouter 1 au nombre d'exemplaires du livre si on supprime l'emprunt
        const livre = await Livre.findOne({ NumLivre: emprunt.NumLiv });
        if (livre) {
            livre.NbrExemplaire += 1;
            await livre.save();
        }

        res.status(200).json({ message: 'Emprunt supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
