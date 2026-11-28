// Only these fields are sent to the frontend.
// We never send extra data (like who liked whom).
const profileFields = ["id", "name", "age", "photo", "bio", "city", "interests"];

module.exports = profileFields;
