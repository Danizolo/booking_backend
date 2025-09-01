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
const travelAgenciesModel = require('./travelagencies')

const buses = sequelize.define("buses", {
  ID: {
    type: DataTypes.INTEGER(11),
    primaryKey: true,
    autoIncrement: true,
  },
  BUSCOMPANYID	: {
    type: DataTypes.INTEGER(11),
  },
  AGENCYID	: {
    type: DataTypes.INTEGER(11),
  },
  BUSTYPE: {
    type: DataTypes.STRING(50),
  },
  RATEPERKM: {
    type: DataTypes.STRING(10),
  },
  FUELTYPE: {
    type: DataTypes.STRING(10),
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



module.exports = buses;
