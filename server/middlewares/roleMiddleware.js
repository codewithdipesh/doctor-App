const adminMiddleware = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) {
    return res
      .status(403)
      .json({ success: false, message: "Access denied: Admins only" });
  }
  next();
};

const doctorMiddleware = (req, res, next) => {
  if (!req.user || !req.user.isDoctor) {
    return res
      .status(403)
      .json({ success: false, message: "Access denied: Doctors only" });
  }
  next();
};

module.exports = { adminMiddleware, doctorMiddleware };
