const {DataTypes}=require('sequelize');

const sequelize=require("../config/db");

const User=sequelize.define("users",{
  id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    age: {
        type: DataTypes.INTEGER
    },

    photo: {
        type: DataTypes.STRING
    },

    bio: {
        type: DataTypes.TEXT
    },

    city: {
        type: DataTypes.STRING
    },

    interests: {
        type: DataTypes.JSON
    }
},{
   tableName: "users",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false
})

module.exports=User;