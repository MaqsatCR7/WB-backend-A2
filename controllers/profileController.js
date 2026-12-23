const Profile = require("../models/profileModel");

const getAllProfiles = (req, res) => {
  const profiles = Profile.getAll();
  res.status(200).json(profiles);
};

const getProfileById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID format. ID must be a number." });
  }

  const profile = Profile.getById(id);
  if (!profile) {
    return res.status(404).json({ error: "Profile not found." });
  }

  res.status(200).json(profile);
};

const createProfile = (req, res) => {
  const { name, email, title, bio } = req.body;
  const newProfile = Profile.create({ name, email, title, bio });
  res.status(201).json(newProfile);
};

const updateProfile = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID format. ID must be a number." });
  }

  const { name, email, title, bio } = req.body;
  const updated = Profile.update(id, { name, email, title, bio });
  if (!updated) {
    return res.status(404).json({ error: "Profile not found." });
  }

  res.status(200).json(updated);
};

const deleteProfile = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID format. ID must be a number." });
  }

  const deleted = Profile.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: "Profile not found." });
  }

  res.status(200).json({ message: "Profile deleted successfully.", profile: deleted });
};

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};