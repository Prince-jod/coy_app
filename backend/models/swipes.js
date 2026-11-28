const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Swipe = sequelize.define("Swipe", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    from_user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    to_user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    action: {
        type: DataTypes.ENUM("Like", "Pass"),
        allowNull: false
    }

}, {
    tableName: "swipes",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
    indexes: [
        {
            unique: true,
            fields: ["from_user_id", "to_user_id"]
        }
    ]
});

module.exports = Swipe;