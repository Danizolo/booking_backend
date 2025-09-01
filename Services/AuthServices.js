/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 07/09/2024 - 20:00:44
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 07/09/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/
const ownerModel = require("../Models/owners");



exports.checkingUserExists = async (phoneNumber,res) => {
  try {
    const userExists = await ownerModel.findOne({
      where: {
        PHONENUMBER: phoneNumber,
      },
      rejectOnEmpty: true,
    });

    return userExists;

  } catch (error) {

    return false;
    
    
  }
};
