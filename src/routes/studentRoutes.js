const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const validateStudent = require('../middleware/validateStudent');

router.get('/', studentController.listStudents);
router.get('/new', studentController.renderCreateForm);
router.post('/', validateStudent, studentController.createStudent);
router.get('/:id/edit', studentController.renderEditForm);
router.put('/:id', validateStudent, studentController.updateStudent);
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
