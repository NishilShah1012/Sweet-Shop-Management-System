require('dotenv').config();

module.exports = function (req, res, next) {
    // Check if the user ID from the token matches the admin user ID from environment variables
    if (req.user.id !== process.env.ADMIN_USER_ID) {
      return res.status(403).json({ msg: 'Access denied. You are not an admin.' });
    }
    next();
  };
  