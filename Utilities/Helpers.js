/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 07/09/2024 - 22:35:57
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 07/09/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/
const bcrypt = require("bcrypt");

exports.hashedPassWord = async (passWord) => {
  try {
    const encryptedPassword = await bcrypt.hash(passWord, 10);
    return encryptedPassword;
  } catch (error) {}
};

exports.DATETODAY_YYYYMMDD = async () => {
  try {
    var todayDate = new Date().toISOString().slice(0, 10);

    return todayDate;
  } catch (error) {}
};
