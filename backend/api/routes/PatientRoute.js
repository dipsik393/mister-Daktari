// routes/PatientRoute.js
import express from 'express';
import { Patient } from '../models/Patient.js';
import { authenticate, authorize, loadResourceAndCheckOwnership } from '../../middleware/auth.js';
import { commonValidation, patientValidation, handleValidationErrors } from '../../utils/validation.js';
import { PatientController } from '../controllers/PatientController.js';

const router = express.Router();

// -------------------------
// Apply authentication to all routes
// -------------------------
router.use(authenticate);

// =========================
// FRONTEND-FRIENDLY ROUTES
// These routes match your current React frontend calls
// =========================

// Get all patients (React fetch: GET /api/patients/get-patients)
router.get(
  '/get-patients',
  async (req, res) => {
    try {
      const patients = await Patient.find({});
      res.json({ success: true, data: patients });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// Register a new patient (React fetch: POST /api/patients/register)
router.post(
  '/register',
  async (req, res) => {
    try {
      const { name, age, gender, mobile, email } = req.body;
      const patient = await Patient.create({ name, age, gender, mobile, email });
      res.json({ success: true, data: patient });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// Delete a patient (React fetch: POST /api/patients/delete-patient)
router.post(
  '/delete-patient',
  async (req, res) => {
    try {
      const { patientId } = req.body;
      await Patient.findByIdAndDelete(patientId);
      res.json({ success: true, message: 'Patient deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// =========================
// SECURE ROLE-BASED PATIENT ROUTES
// Admin/Doctor/Patient with proper authorization
// =========================

// Admin/Doctor only: Get all patients with pagination
router.get(
  '/',
  authorize('admin', 'doctor'),
  commonValidation.pagination,
  handleValidationErrors,
  PatientController.getAllPatients
);

// Create a patient (patient role)
router.post(
  '/',
  authorize('patient'),
  patientValidation.create,
  handleValidationErrors,
  PatientController.createPatient
);

// Get a specific patient by ID
router.get(
  '/:id',
  commonValidation.mongoId,
  handleValidationErrors,
  loadResourceAndCheckOwnership(Patient),
  PatientController.getPatientById
);

// Update a patient
router.put(
  '/:id',
  commonValidation.mongoId,
  patientValidation.update,
  handleValidationErrors,
  loadResourceAndCheckOwnership(Patient),
  PatientController.updatePatient
);

// Delete a patient (secure)
router.delete(
  '/:id',
  commonValidation.mongoId,
  handleValidationErrors,
  loadResourceAndCheckOwnership(Patient),
  PatientController.deletePatient
);

// Patient appointments
router.get(
  '/:id/appointments',
  commonValidation.mongoId,
  commonValidation.pagination,
  handleValidationErrors,
  loadResourceAndCheckOwnership(Patient),
  PatientController.getPatientAppointments
);

// Medical history
router.get(
  '/:id/medical-history',
  commonValidation.mongoId,
  handleValidationErrors,
  loadResourceAndCheckOwnership(Patient),
  PatientController.getMedicalHistory
);

router.post(
  '/:id/medical-history',
  commonValidation.mongoId,
  handleValidationErrors,
  loadResourceAndCheckOwnership(Patient),
  PatientController.addMedicalHistory
);

// Allergies
router.post(
  '/:id/allergies',
  commonValidation.mongoId,
  handleValidationErrors,
  loadResourceAndCheckOwnership(Patient),
  PatientController.addAllergy
);

export default router;