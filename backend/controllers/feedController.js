const { Op } = require("sequelize");
const { User, Swipe } = require("../models/Association");
const currentUserId = require("../config/currentUser");
const profileFields = require("../config/profileFields");

// GET /feed
// Returns profiles the logged-in user has NOT swiped on yet.
const getFeed = async (req, res) => {
  try {
    // 1. Find everyone the user already swiped on (Like or Pass)
    const swipes = await Swipe.findAll({
      where: { from_user_id: currentUserId },
      attributes: ["to_user_id"]
    });

    const hiddenIds = swipes.map((swipe) => swipe.to_user_id);

    // 2. Also hide the user's own profile
    hiddenIds.push(currentUserId);

    // 3. Get all other profiles
    const profiles = await User.findAll({
      where: { id: { [Op.notIn]: hiddenIds } },
      attributes: profileFields,
      order: [["id", "ASC"]]
    });

    return res.status(200).json({
      success: true,
      count: profiles.length,
      profiles: profiles
    });
  } catch (error) {
    console.error("Feed Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch profiles"
    });
  }
};

module.exports = { getFeed };
