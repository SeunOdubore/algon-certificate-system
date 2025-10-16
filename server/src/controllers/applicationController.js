// src/controllers/applicationController.js
const prisma = require('../lib/prisma');
const { generateControlNumber } = require('../utils/controlNumber');

exports.submitApplication = async (req, res) => {
  try {
    const { 
      fullName, phoneNumber, email, village, landmarks, otherInfo,
      stateId, localGovId 
    } = req.body;

    const state = await prisma.state.findUnique({ where: { id: parseInt(stateId) } });
    const lg = await prisma.localGovernment.findUnique({ where: { id: parseInt(localGovId) } });
    
    if (!state || !lg) {
      return res.status(400).json({ error: 'Invalid state or local government' });
    }

    const controlNumber = generateControlNumber(state.code, lg.code);

    const app = await prisma.application.create({
       {
        fullName,
        phoneNumber,
        email,
        village,
        landmarks,
        otherInfo: otherInfo || '',
        traditionalRulerDoc: req.file?.filename || '',
        controlNumber,
        stateId: parseInt(stateId),
        localGovId: parseInt(localGovId),
        applicantId: req.user?.id || null,
        status: 'PENDING'
      }
    });

    res.status(201).json(app);
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ error: 'Failed to submit application' });
  }
};

exports.verifyCertificate = async (req, res) => {
  try {
    const { controlNumber } = req.params;
    const app = await prisma.application.findUnique({
      where: { controlNumber },
      include: { state: true, localGovernment: true }
    });

    if (!app || app.status !== 'APPROVED') {
      return res.status(404).json({ valid: false, error: 'Certificate not found or invalid' });
    }

    res.json({
      valid: true,
       {
        fullName: app.fullName,
        village: app.village,
        localGovernment: app.localGovernment.name,
        state: app.state.name,
        issueDate: app.updatedAt
      }
    });
  } catch (error) {
    console.error('Verify error:', error);
    res.status(500).json({ error: 'Verification failed' });
  }
};