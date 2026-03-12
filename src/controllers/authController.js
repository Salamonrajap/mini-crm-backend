const authService = require("../services/authService");

exports.register = async (req, res) => {

  try {

    const result = await authService.registerUser(req.body);

    res.status(201).json(result);

  } catch (error) {

    res.status(400).json({ message: error.message });

  }
};

exports.login = async (req, res) => {

  try {

    const result = await authService.loginUser(req.body);

    res.json(result);

  } catch (error) {

    res.status(400).json({ message: error.message });

  }
};