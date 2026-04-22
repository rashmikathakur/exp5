function validateStudent(req, res, next) {
  const { name, email, age, course } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) errors.push('Name must be at least 2 characters long');
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) errors.push('Valid email is required');
  if (!age || Number(age) < 16) errors.push('Age must be 16 or above');
  if (!course || course.trim().length < 2) errors.push('Course is required');

  if (errors.length) {
    return res.status(400).render('students/form', {
      title: req.params.id ? 'Edit Student' : 'Add Student',
      student: req.body,
      errors,
      formAction: req.params.id ? `/students/${req.params.id}?_method=PUT` : '/students',
      isEdit: Boolean(req.params.id)
    });
  }

  next();
}

module.exports = validateStudent;
