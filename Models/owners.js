/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 31/08/2024 - 20:31:49
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 31/08/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/

const { DataTypes } = require("sequelize");
const mysqlDB = require("../Config/Database");
const sequelize = mysqlDB;
const travelAgencyModel = require("./travelagencies");

const owners = sequelize.define("owners", {
  ID: {
    type: DataTypes.INTEGER(11),
    primaryKey: true,
    autoIncrement: true,
  },
  NAME: {
    type: DataTypes.TEXT,
  },
  AGE: {
    type: DataTypes.INTEGER(11),
  },
  AADHAR: {
    type: DataTypes.STRING(20),
  },
  PAN: {
    type: DataTypes.STRING(20),
  },

  ADDRESSNUMBER: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  STREET: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  LANDMARK: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  AREA: {
    type: DataTypes.STRING(100),
    allowNull: false,

  },
  CITY: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  PINCODE: {
    type: DataTypes.STRING(10),
    allowNull: false,
  },
  PHONENUMBER: {
    type: DataTypes.STRING(20),
  },
  PASSWORD:{
    type: DataTypes.TEXT,
  },
  PASSWORDCREATED: {
    type: DataTypes.DATE,
    allowNull: true
  },
  ISACTIVE: {
    type: DataTypes.TINYINT,
    defaultValue: 1,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});


module.exports = owners;
