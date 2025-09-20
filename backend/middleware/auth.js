const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Get token from header
  let token;
  const authHeader = req.header('Authorization');

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7, authHeader.length);
  } else {
    token = req.header('x-auth-token');
  }

  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // Verify token
  try {
    // Check if the JWT_KEY is set
    if (!process.env.JWT_KEY) {
      console.error('FATAL ERROR: JWT_KEY is not defined.');
      return res.status(500).json({ msg: 'Server configuration error' });
    }

    const decoded = jwt.verify(token, process.env.JWT_KEY);
    req.user = decoded.user;
    next();
  } catch (err) {
    // Catch invalid tokens and other JWT errors
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
