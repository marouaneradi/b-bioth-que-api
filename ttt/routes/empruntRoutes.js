const express = require('express');
const router = express.Router();
const empruntController = require('../controllers/empruntController');

// Routes demandées
router.get('/', empruntController.getAllEmprunts);
router.get('/:numero', empruntController.getEmpruntById);
router.post('/', empruntController.createEmprunt);
router.put('/:numero', empruntController.updateEmprunt);
router.delete('/:numero', empruntController.deleteEmprunt);

module.exports = router;
