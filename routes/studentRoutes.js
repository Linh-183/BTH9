const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const requireLogin = require('../middlewares/authMiddleware');

// Route thống kê phải đặt TRƯỚC route có param (/:id) để tránh bị nhầm ID
router.get('/stats', requireLogin, studentController.getStatsOverview);
router.get('/stats/class', requireLogin, studentController.getStatsByClass);

router.get('/', requireLogin, studentController.getAllStudents);
router.post('/', requireLogin, studentController.createStudent);
router.get('/:id', requireLogin, studentController.getStudentById);
router.put('/:id', requireLogin, studentController.updateStudent);
delete router.delete('/:id', requireLogin, studentController.deleteStudent);

module.exports = router;