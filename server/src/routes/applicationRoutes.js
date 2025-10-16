// src/routes/applicationRoutes.js
const express = require('express');
const multer = require('multer');
const { submitApplication, verifyCertificate } = require('../controllers/applicationController');
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.post('/apply', upload.single('traditionalRulerDoc'), submitApplication);
router.get('/verify/:controlNumber', verifyCertificate);

module.exports = router;