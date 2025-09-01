/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 07/09/2024 - 19:24:33
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 07/09/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/

const authServices = require("../Services/AuthServices");
const authValidations = require("../Validations/AuthValidations");
const helperFunctions = require("../Utilities/Helpers");
const ownersModel = require("../Models/owners");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

exports.registerNewUser = async (req, res) => {
  try {
    const params = req.body;
    const dataValidation = await authValidations.userRegistrationValidation(
      params,
      res
    );

    const userExists = await authServices.checkingUserExists(
      params.phoneNumber,
      res
    );

    if (!userExists) {
      const gettingHashedPassword = await helperFunctions.hashedPassWord(
        params.passWord
      );

      let dataToCreate = {
        NAME: params.name,
        AGE: params.age,
        AADHAR: params.aadhar,
        PAN: params.pan,
        ADDRESSNUMBER: params.addressNumber,
        STREET: params.street,
        LANDMARK: params.landMark,
        AREA: params.area,
        CITY: params.city,
        PINCODE: params.pinCode,
        PHONENUMBER: params.phoneNumber,
        PASSWORD: gettingHashedPassword,
        PASSWORDCREATED: await helperFunctions.DATETODAY_YYYYMMDD(),
        ISACTIVE: 1,
      };

      const registerUser = await ownersModel.create(dataToCreate);

      if (registerUser) {
        res.status(201).json({
          message: "User registered Successfully...",
        });
      } else {
        res.status(400).json({
          message: "Error registering user...",
        });
      }
    } else {
      res.status(409).json({
        message: "Phone Nunber already registered...",
      });
    }
  } catch (error) {
    console.log(error);
  }
};

exports.signIn = async (req, res) => {
  try {
    const params = req.body;
    const validation = await authValidations.signInValidation(params, res);
    const userExist = await authServices.checkingUserExists(
      params.phoneNumber.toString(),
      res
    );

    if (!userExist) {
      res.status(409).json({
        message: "No User Found...",
      });
    } else {
      const checkingPassword = await bcrypt.compare(
        params.passWord,
        userExist.PASSWORD
      );

      if (checkingPassword) {
        let secretKey = process.env.JWTSECRETKEY;
        const token = jwt.sign({ ID: userExist.ID }, secretKey, {
          expiresIn: "1h",
        });
        res.status(200).json({
          status: true,
          token: token,
          data: userExist
        });
      } else {
        res.status(409).json({
          status: false,
          message: "Incorrect Password...",
        });
      }
    }
  } catch (error) {
    console.log(error);
    
  }
};
