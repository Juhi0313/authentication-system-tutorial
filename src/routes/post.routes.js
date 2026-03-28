const express = require('express');
const jwt = require('jsonwebtoken'); // added
const userModel = require('../models/user.model');
const router = express.Router();

//dummy api
router.post('/create', async (req, res) => {
  //console.log(req.body)
  //console.log(req.cookies)
  const token = req.cookies.token;
  if(!token){
    return res.status(401).json({ message: "no token provided" }); // added return
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded)
    const user = await userModel.findOne({
      _id: decoded.id
    })
    console.log(user)
  } catch (err) {
    return res.status(401).json({ message: "token is invalid" }); // added return
  }
  res.send("post created successfully")
})

module.exports = router;