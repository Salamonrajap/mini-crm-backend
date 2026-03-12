const prisma = require("../db/prisma");
const bcrypt = require("bcryptjs");
const jwtUtil = require("../utils/jwt");

exports.registerUser = async ({ name, email, password }) => {

  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword
    }
  });

  const token = jwtUtil.generateToken({
    id: user.id,
    role: user.role
  });

  return { token, user };
};

exports.loginUser = async ({ email, password }) => {

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new Error("Invalid email");
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    throw new Error("Invalid password");
  }

  const token = jwtUtil.generateToken({
    id: user.id,
    role: user.role
  });

  return { token, user };
};