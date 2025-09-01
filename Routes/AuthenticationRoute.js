/**
    * @description      : 
    * @author           : DHANUSH
    * @group            : 
    * @created          : 07/09/2024 - 19:31:14
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 07/09/2024
    * - Author          : DHANUSH
    * - Modification    : 
**/
const express = require('express');
const authenticationRoute = express.Router();
const authenticationController = require('../Controllers/AuthenticationController');

authenticationRoute.post('/register', authenticationController.registerNewUser);
authenticationRoute.post('/signIn', authenticationController.signIn);

module.exports = authenticationRoute;

