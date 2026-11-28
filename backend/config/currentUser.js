// This app has only ONE logged-in user (no login is needed for the assignment).
// The seed script makes this user first, so the id is 1.
// If your logged-in user has a different id, set CURRENT_USER_ID in .env
require("dotenv").config();

const currentUserId = Number(process.env.CURRENT_USER_ID) || 1;

module.exports = currentUserId;
