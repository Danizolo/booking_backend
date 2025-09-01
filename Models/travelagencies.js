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
const busesModel = require('../Models/buses')
const ownersModel = require('./owners')

const travelagencies = sequelize.define("travelagencies", {
  ID: {
    type: DataTypes.INTEGER(11),
    primaryKey: true,
    autoIncrement: true,
  },
  OWNERID: {
    type: DataTypes.INTEGER(11),
  },
  NAME: {
    type: DataTypes.STRING(100),
  },

  ADDRESSNUMBER: {
    type: DataTypes.INTEGER(11),
    allowNull: false,
  },
  STREET: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  LANDMARK: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  AREA: {
    type: DataTypes.STRING(100),
  },
  CITY: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  PINCODE: {
    type: DataTypes.INTEGER(11),
    allowNull: false,
  },
  PHONENUMBER: {
    type: DataTypes.STRING(13),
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
travelagencies.hasMany(busesModel , {as: 'totalBuses', foreignKey: "AGENCYID" });
travelagencies.hasMany(busesModel , {as: 'activeBuses', foreignKey: "AGENCYID" });


ownersModel.hasMany(travelagencies, { foreignKey: "OWNERID" , as: 'agency'});




module.exports = travelagencies;
