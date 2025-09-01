/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 07/09/2024 - 20:48:39
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 07/09/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/
exports.userRegistrationValidation = async (params, res) => {
  try {
    if (
      params.name === undefined ||
      params.name === "" ||
      params.name === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field name missing....",
      });
    }
    if (params.age === undefined || params.age === "" || params.age === null) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field age missing....",
      });
    } else {
      let age = params.age;
      if (age.toString().length != 2) {
        res.status(400).json({
          error: "Incorrect Field",
          message: "Required Field age must be 2 in length...",
        });
      }
    }
    if (
      params.phoneNumber === undefined ||
      params.phoneNumber === "" ||
      params.phoneNumber === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field phone number missing...",
      });
    } else {
      let phoneNumber = params.phoneNumber;

      if (phoneNumber.toString().length != 10) {
        res.status(400).json({
          error: "Incorrect Field",
          message: "Required Field phone number must be 10 in length...",
        });
      }
    }
    if (
      params.aadhar === undefined ||
      params.aadhar === "" ||
      params.aadhar === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field aadhar number missing...",
      });
    } else {
      let aadhar = params.aadhar;

      if (aadhar.toString().length != 12) {
        res.status(400).json({
          error: "Incorrect Field",
          message: "Required Field aadhar number must be 12 in length...",
        });
      }
    }
    if (params.pan === undefined || params.pan === "" || params.pan === null) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field pan number missing...",
      });
    } else {
      let pan = params.pan;

      if (pan.toString().length != 10) {
        res.status(400).json({
          error: "Incorrect Field",
          message: "Required Field pan number must be 10 in length...",
        });
      }
    }
    if (
      params.addressNumber === undefined ||
      params.addressNumber === "" ||
      params.addressNumber === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field address number missing...",
      });
    } else {
      let addressNumber = params.addressNumber;

      if (addressNumber.toString().length > 20) {
        res.status(400).json({
          error: "Incorrect Field",
          message:
            "Required Field address number should not exceed than 20 characters...",
        });
      }
    }
    if (
      params.street === undefined ||
      params.street === "" ||
      params.street === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field street missing...",
      });
    } else {
      let street = params.street;

      if (street.toString().length > 50) {
        res.status(400).json({
          error: "Incorrect Field",
          message:
            "Required Field street should not exceed than 50 characters...",
        });
      }
    }
    if (
      params.area === undefined ||
      params.area === "" ||
      params.area === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field area missing...",
      });
    } else {
      let area = params.area;

      if (area.toString().length > 50) {
        res.status(400).json({
          error: "Incorrect Field",
          message:
            "Required Field area should not exceed than 50 characters...",
        });
      }
    }
    if (
      params.city === undefined ||
      params.city === "" ||
      params.city === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field city missing...",
      });
    } else {
      let city = params.city;

      if (city.toString().length > 50) {
        res.status(400).json({
          error: "Incorrect Field",
          message:
            "Required Field city should not exceed than 50 characters...",
        });
      }
    }
    if (
      params.pinCode === undefined ||
      params.pinCode === "" ||
      params.pinCode === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field PinCode missing...",
      });
    } else {
      let pinCode = params.pinCode;

      if (pinCode.toString().length != 6) {
        res.status(400).json({
          error: "Incorrect Field",
          message: "Required Field Pin Code must be 6 in length...",
        });
      }
    }
    if (
      params.passWord === undefined ||
      params.passWord === "" ||
      params.passWord === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field Password missing...",
      });
    } else {
      let passWord = params.passWord;

      if (passWord.toString().length < 8 || passWord.toString().length > 15) {
        res.status(400).json({
          error: "Incorrect Field",
          message:
            "Required Field Password length must be in between 8 and 15...",
        });
      } else {
        if (!passWord.match(/[a-z]+/)) {
          res.status(400).json({
            error: "Incorrect Field",
            message:
              "Required Field Password must contain a lowercase alphabet...",
          });
        }
        if (!passWord.match(/[A-Z]+/)) {
          res.status(400).json({
            error: "Incorrect Field",
            message:
              "Required Field Password must contain a uppercase alphabet...",
          });
        }
        if (!passWord.match(/[0-9]+/)) {
          res.status(400).json({
            error: "Incorrect Field",
            message: "Required Field Password must contain atleast 1 number...",
          });
        }
        if (!passWord.match(/[$@#&*!]+/)) {
          res.status(400).json({
            error: "Incorrect Field",
            message:
              "Required Field Password must contain atleast one special character...",
          });
        }
      }
    }
  } catch (error) {
    console.log(error);
  }
};

exports.signInValidation = async (params, res) => {
  try {
    if (
      params.phoneNumber === undefined ||
      params.phoneNumber === "" ||
      params.phoneNumber === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field phone number missing...",
      });
    } else {
      let phoneNumber = params.phoneNumber;

      if (phoneNumber.toString().length != 10) {
        res.status(400).json({
          error: "Incorrect Field",
          message: "Required Field phone number must be 10 in length...",
        });
      }
    }

    if (
      params.passWord === undefined ||
      params.passWord === "" ||
      params.passWord === null
    ) {
      res.status(400).json({
        error: "Data Missing",
        message: "Required field Password missing...",
      });
    } 
  } catch (error) {
  }
};
