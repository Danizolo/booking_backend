/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 07/09/2024 - 18:21:04
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 07/09/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/
const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {
  try {
    const token = req.header("Authorization");
    const userId = req.header("userId");

    if (!token) {
      return res.status(401).json({
        status: 401,
        message: "Access Denied! No Authorization token found...",
      });
    } else {
      const decoded = jwt.verify(token, process.env.JWTSECRETKEY);

      if (parseInt(userId) === decoded.ID) {
        next();
      } else {
        res.status(401).json({ status: 401, message: "Access Denied! Invalid user..." });
      }
    }
  } catch (error) {
    res.status(401).json({ status: 401, message: "Access Denied! Invalid token..." });

    console.log(error);
  }
};
