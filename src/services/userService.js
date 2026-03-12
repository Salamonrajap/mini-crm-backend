const prisma = require("../db/prisma");

exports.getAllUsers = async () => {

  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true
    }
  });

};

exports.deleteUser = async (id) => {

  return prisma.user.delete({
    where: { id }
  });

};