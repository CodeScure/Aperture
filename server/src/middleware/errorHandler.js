function errorHandler(err, _req, res, _next) {
  console.error(err);

  if (err.name === 'MulterError' || err.message?.startsWith('Unsupported file type')) {
    return res.status(400).json({ error: err.message });
  }

  res.status(err.status || 500).json({
    error: err.message || 'Something went wrong on our end.',
  });
}

module.exports = { errorHandler };
