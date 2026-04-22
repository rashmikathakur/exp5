function errorHandler(err, req, res, next) {
  console.error(err.stack);

  if (req.originalUrl.startsWith('/api')) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message || 'Server Error'
    });
  }

  res.status(err.statusCode || 500).render('students/error', {
    title: 'Error',
    message: err.message || 'Something went wrong'
  });
}

module.exports = errorHandler;
