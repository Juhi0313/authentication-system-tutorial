const userModel = require('../models/user.model');
const jwt = require("jsonwebtoken");
async function registerUser(req,res) {
  const { username, email, password } = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    email
  })
  if(isUserAlreadyExists) {
    return res.status(409).json({
      message: "user already exists"
    })
  }

  const user = await userModel.create({
    username, email, password
  })

  //creating token
  const token = jwt.sign({
    id: user._id //_id means unique id
  }, process.env.JWT_SECRET)
  
  //jwt.sign is the method that creates token. data inside it should be unique and belong to that user

  res.cookie("token", token) //saving the token in cookie

  res.status(201).json({ message: "user registered successfully", user, })

}
module.exports={ registerUser }  