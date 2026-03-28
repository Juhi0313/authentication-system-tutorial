//this is where we actually create registered apis

const express = require('express')
const authController = require('../controllers/auth.controller');
const { _router } = require('../app');

const router = express.Router();


//api
router.post("/register",authController.registerUser) // mean first we have to write /api/auth and only then we can access register api because in app.js we have used /api/auth

//router.get('/test', (req, res) => {
  //console.log("cookies: ", req.cookies)
  //res.json({
    //message: "test route",
    //cookies: req.cookies
  //})
//})


module.exports = router;