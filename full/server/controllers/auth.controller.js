const UserModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const postRegisterHandler = async (req, res) => {
  const { username, password, email } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await new UserModel({
    username,
    password: hashedPassword,
    email,
  });
  await newUser.save();
  console.log(`User register ${username}, hashed password: ${hashedPassword}`);

  res.status(201).send("User registered");
};

const postLoginHandler = async (req, res) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email });

  if (!user) res.status(400).send("Invalid credential");

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) res.status(400).send("Invalid credential");

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({token})
};

module.exports = {
  postRegisterHandler,
  postLoginHandler,
};
