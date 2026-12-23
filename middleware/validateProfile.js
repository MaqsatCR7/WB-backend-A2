const validateProfile = (req, res, next) => {
  const { name, email, title, bio } = req.body;

  if (!name || !email || !title || !bio) {
    return res.status(400).json({
      error: "Validation Error",
      message: "All fields (name, email, title, bio) are required."
    });
  }

  if (typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({
      error: "Validation Error",
      message: "Please provide a valid email address."
    });
  }

  next();
};

module.exports = validateProfile;