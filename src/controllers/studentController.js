const Student = require('../models/Student');

exports.renderHome = (req, res) => {
  res.redirect('/students');
};

exports.listStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.render('students/index', {
      title: 'Student Management System',
      students
    });
  } catch (error) {
    next(error);
  }
};

exports.renderCreateForm = (req, res) => {
  res.render('students/form', {
    title: 'Add Student',
    student: {},
    errors: [],
    formAction: '/students',
    isEdit: false
  });
};

exports.createStudent = async (req, res, next) => {
  try {
    await Student.create(req.body);
    res.redirect('/students');
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).render('students/form', {
        title: 'Add Student',
        student: req.body,
        errors: ['Email already exists'],
        formAction: '/students',
        isEdit: false
      });
    }
    next(error);
  }
};

exports.renderEditForm = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      const err = new Error('Student not found');
      err.statusCode = 404;
      throw err;
    }

    res.render('students/form', {
      title: 'Edit Student',
      student,
      errors: [],
      formAction: `/students/${student._id}?_method=PUT`,
      isEdit: true
    });
  } catch (error) {
    next(error);
  }
};

exports.updateStudent = async (req, res, next) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    res.redirect('/students');
  } catch (error) {
    next(error);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/students');
  } catch (error) {
    next(error);
  }
};
