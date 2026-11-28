import { API_URL } from "./config";

// fetch, but with a friendly message when the server cannot be reached
const sendRequest = async (url, options) => {
  try {
    return await fetch(url, options);
  } catch (error) {
    throw new Error("Cannot reach the server. Check your connection and try again.");
  }
};

// GET /feed -> profiles not swiped yet
export const getFeed = async () => {
  const response = await sendRequest(`${API_URL}/feed`);

  if (!response.ok) {
    throw new Error("Could not load profiles. Please try again.");
  }

  const data = await response.json();
  return data.profiles;
};

// POST /swipe -> saves a Like or Pass, returns { matched: true or false }
export const postSwipe = async (profileId, action) => {
  const response = await sendRequest(`${API_URL}/swipe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ to_user_id: profileId, action: action })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not save your swipe. Try again.");
  }

  return data;
};

// GET /matches -> profiles that matched with you
export const getMatches = async () => {
  const response = await sendRequest(`${API_URL}/matches`);

  if (!response.ok) {
    throw new Error("Could not load matches. Please try again.");
  }

  const data = await response.json();
  return data.matches;
};
