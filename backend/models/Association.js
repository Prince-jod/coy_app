const User = require("./User");
const Swipe = require("./swipes");
const Match = require("./Match");

// User -> Swipe
User.hasMany(Swipe, {
    foreignKey: "from_user_id",
    as: "sentSwipes"
});

Swipe.belongsTo(User, {
    foreignKey: "from_user_id",
    as: "sender"
});

// User -> Received Swipes
User.hasMany(Swipe, {
    foreignKey: "to_user_id",
    as: "receivedSwipes"
});

Swipe.belongsTo(User, {
    foreignKey: "to_user_id",
    as: "receiver"
});

// User -> Matches
User.hasMany(Match, {
    foreignKey: "user_one_id",
    as: "firstUserMatches"
});

User.hasMany(Match, {
    foreignKey: "user_two_id",
    as: "secondUserMatches"
});

Match.belongsTo(User, {
    foreignKey: "user_one_id",
    as: "userOne"
});

Match.belongsTo(User, {
    foreignKey: "user_two_id",
    as: "userTwo"
});

module.exports = {
    User,
    Swipe,
    Match
};