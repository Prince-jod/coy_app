const sequelize = require("../config/db");
const { User, Swipe, Match } = require("../models/Association");
const currentUserId = require("../config/currentUser");

// POST /swipe
// Body: { to_user_id: 5, action: "Like" or "Pass" }
// Saves the swipe and tells us if it created a match.
const postSwipe = async (req, res) => {
  // A transaction means: save everything, or save nothing
  const transaction = await sequelize.transaction();

  try {
    const { to_user_id, action } = req.body;
    const toUserId = Number(to_user_id);

    // 1. Check the input
    if (!Number.isInteger(toUserId) || toUserId <= 0) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: "Valid to_user_id is required"
      });
    }

    if (action !== "Like" && action !== "Pass") {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: "Action must be Like or Pass"
      });
    }

    if (toUserId === currentUserId) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: "You cannot swipe yourself"
      });
    }

    // 2. Check the other user exists
    const otherUser = await User.findByPk(toUserId, { transaction });

    if (!otherUser) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // 3. Save the swipe
    // (a second swipe on the same user fails because of the unique index)
    await Swipe.create(
      {
        from_user_id: currentUserId,
        to_user_id: toUserId,
        action: action
      },
      { transaction }
    );

    // 4. Check for a match: both users must have liked each other
    let matched = false;

    if (action === "Like") {
      const theirLike = await Swipe.findOne({
        where: {
          from_user_id: toUserId,
          to_user_id: currentUserId,
          action: "Like"
        },
        transaction
      });

      if (theirLike) {
        // Smaller id always goes first, so a pair is saved only once
        await Match.create(
          {
            user_one_id: Math.min(currentUserId, toUserId),
            user_two_id: Math.max(currentUserId, toUserId)
          },
          { transaction }
        );

        matched = true;
      }
    }

    await transaction.commit();

    // We only say "matched" when it is mutual. Nothing else is revealed.
    return res.status(201).json({
      success: true,
      message: matched ? "It's a match!" : "Swipe saved",
      matched: matched
    });
  } catch (error) {
    await transaction.rollback();
    console.error("Swipe Error:", error);

    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({
        success: false,
        message: "You have already swiped this profile"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to save swipe"
    });
  }
};

module.exports = { postSwipe };
