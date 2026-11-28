const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Match = sequelize.define("Match", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    user_one_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    user_two_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

}, {
    tableName: "matches",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,

    indexes: [
        {
            unique: true,
            fields: ["user_one_id", "user_two_id"]
        }
    ]
});

module.exports = Match;