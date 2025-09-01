/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 31/08/2024 - 22:20:04
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 31/08/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/
const travelAgencyModel = require("../../Models/travelagencies");
const ownersModel = require("../../Models/owners");
const busesModel = require("../../Models/buses");
const sequelize = require("sequelize");

exports.getAllTravelAgencies = async (req, res) => {
  try {
    let ownerId = parseInt(req.header("userId"));
    const travelAgencies = await ownersModel.findOne({
      where: {
        ID: ownerId,
        ISACTIVE: 1,
      },
      attributes: ["NAME"],
      include: [
        {
          model: travelAgencyModel,
          attributes: ["NAME", "PHONENUMBER","ID"],
          as: "agency",
          include: [
            {
              model: busesModel,
              as: "totalBuses",
              attributes: [
                "ID",
                // [sequelize.fn("COUNT", sequelize.col("AGENCYID")),
                // "totalBus"]
              ],

              // raw: true,
            },
            {
              model: busesModel,
              as: "activeBuses",
              where: {
                ISACTIVE: 1,
              },
              attributes: ["ID"],
            },
          ],
        },
      ],
    });

    if (travelAgencies) {
      res.status(200).json({
        status: true,
        message: "Successfully fetched all data",
        data: travelAgencies,
      });
    } else {
      res.status(400).json({
        Status: "Error",
      });
    }
  } catch (error) {
    console.log(error);
  }
};
