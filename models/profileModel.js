let profiles = [
  {
    id: 1,
    name: "Maksat Nauanuly",
    email: "maksat@astanait.edu.kz",
    title: "Software Engineering Student",
    bio: "2nd-year student at AITU focused on backend development with Node.js and Go."
  }
];

let nextId = 2;

const getAll = () => profiles;

const getById = (id) => profiles.find((p) => p.id === id);

const create = (data) => {
  const newProfile = { id: nextId++, ...data };
  profiles.push(newProfile);
  return newProfile;
};

const update = (id, data) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;
  profiles[index] = { ...profiles[index], ...data, id };
  return profiles[index];
};

const remove = (id) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;
  return profiles.splice(index, 1)[0];
};

module.exports = { getAll, getById, create, update, remove };