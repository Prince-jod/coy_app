const { Op } = require("sequelize");
const { User, Match } = require("../models/Association");
const currentUserId = require("../config/currentUser");
const profileFields = require("../config/profileFields");

// GET /matches
// Returns the profiles that matched with the logged-in user (newest first).
const getMatches = async (req, res) => {
  try {
    // 1. Find all matches of the logged-in user
    const matches = await Match.findAll({
      where: {
        [Op.or]: [
          { user_one_id: currentUserId },
          { user_two_id: currentUserId }
        ]
      },
      order: [["created_at", "DESC"]]
    });

    // 2. Get the id of the OTHER person in each match
    const otherUserIds = matches.map((match) =>
      match.user_one_id === currentUserId ? match.user_two_id : match.user_one_id
    );

    // 3. Get their profiles
    const users = await User.findAll({
      where: { id: { [Op.in]: otherUserIds } },
      attributes: profileFields
    });

    // 4. Keep the newest match first
    const matchedUsers = otherUserIds
      .map((id) => users.find((user) => user.id === id))
      .filter((user) => user !== undefined);

    return res.status(200).json({
      success: true,
      count: matchedUsers.length,
      matches: matchedUsers
    });
  } catch (error) {
    console.error("Match Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch matches"
    });
  }
};

module.exports = { getMatches };
