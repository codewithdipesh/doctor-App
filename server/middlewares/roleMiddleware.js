const adminMiddleware = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) {
    return res
      .status(403)
      .json({ success: false, message: "Access denied: Admins only" });
  }
  next();
};

const doctorMiddleware = (req, res, next) => {
  if (!req.user) {
    return res
      .status(403)
      .json({ success: false, message: "Access denied: Doctors only" });
  }

  if (req.user.isAdmin || req.user.isDoctor) {
    return next();
  }

  return res
    .status(403)
    .json({ success: false, message: "Access denied: Doctors only" });
};

module.exports = { adminMiddleware, doctorMiddleware };
