const { User, Match } = require("../models/Association");
const { Op } = require("sequelize");

const getMatches = async (req, res) => {
  console.log("getMatches controller called");

const currentUserId = Number(req.params.userId);
  try {
    // 1. Find all matches of current user
    const matches = await Match.findAll({
      where: {
        [Op.or]: [
          { user_one_id: currentUserId },
          { user_two_id: currentUserId }
        ]
      }
    });

    // 2. Get the IDs of matched users
    const matchedUserIds = matches.map((match) =>
      match.user_one_id === currentUserId
        ? match.user_two_id
        : match.user_one_id
    );

    // 3. Fetch matched users' profiles
    const matchedUsers = await User.findAll({
      where: {
        id: {
          [Op.in]: matchedUserIds
        }
      }
    });

    // 4. Send response
    return res.status(200).json({
      success: true,
      count: matchedUsers.length,
      matches: matchedUsers
    });

  } catch (err) {
    console.error("Match Error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch matches"
    });
  }
};

module.exports = { getMatches };