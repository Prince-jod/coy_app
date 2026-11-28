const { Op } = require("sequelize");
const { User, Swipe } = require("../models/Association");

const getFeed = async (req, res) => {
    try {
const currentUserId = Number(req.params.userId);
        const swipedUsers = await Swipe.findAll({
            where: {
                from_user_id: currentUserId
            },
            attributes: ["to_user_id"]
        });

        const swipedUserIds = swipedUsers.map(
            (swipe) => swipe.to_user_id
        );

        
        const feed = await User.findAll({
            where: {
                id: {
                    [Op.ne]: currentUserId,
                    [Op.notIn]: swipedUserIds
                }
            }
        });

        return res.status(200).json({
            success: true,
            count: feed.length,
            profiles: feed
        });

    } catch (error) {
        console.error("Feed Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch discover feed"
        });
    }
};

module.exports = { getFeed };