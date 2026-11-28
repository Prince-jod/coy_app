const { Op } = require("sequelize");
const sequelize = require("../config/db");
const { User, Swipe, Match } = require("../models/Association");

const postSwipe = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
const currentUserId = Number(req.params.userId);
    const { to_user_id, action } = req.body;
    const toUserId = Number(to_user_id);

    if (!Number.isInteger(toUserId) || toUserId <= 0) {
      await transaction.rollback();

      return res.status(400).json({
        success: false,
        message: "Valid to_user_id is required"
      });
    }

    if (!["Like", "Pass"].includes(action)) {
      await transaction.rollback();

      return res.status(400).json({
        success: false,
        message: "Action must be Like or Pass"
      });
    }

    if (currentUserId === toUserId) {
      await transaction.rollback();

      return res.status(400).json({
        success: false,
        message: "You cannot swipe yourself"
      });
    }

    const targetUser = await User.findByPk(toUserId, {
      transaction
    });

    if (!targetUser) {
      await transaction.rollback();

      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    await Swipe.create(
      {
        from_user_id: currentUserId,
        to_user_id: toUserId,
        action
      },
      { transaction }
    );

    let matched = false;

    if (action === "Like") {
      const reciprocalLike = await Swipe.findOne({
        where: {
          from_user_id: toUserId,
          to_user_id: currentUserId,
          action: "Like"
        },
        transaction
      });

      if (reciprocalLike) {
        const userOneId = Math.min(currentUserId, toUserId);
        const userTwoId = Math.max(currentUserId, toUserId);

        await Match.create(
          {
            user_one_id: userOneId,
            user_two_id: userTwoId
          },
          { transaction }
        );

        matched = true;
      }
    }

    await transaction.commit();

    return res.status(201).json({
      success: true,
      message: matched ? "It's a match!" : "Swipe saved successfully",
      matched
    });

  } catch (error) {
    await transaction.rollback();

    console.error("Swipe Error:", error);

    // Duplicate swipe
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({
        success: false,
        message: "You have already swiped this user"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to save swipe"
    });
  }
};

module.exports = { postSwipe };