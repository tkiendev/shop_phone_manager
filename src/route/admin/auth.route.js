const express = require('express');
const route = express.Router();

const authController = require('../../controller/admin/auth.controller.js');

route.get('/login', authController.login);

module.exports = route;