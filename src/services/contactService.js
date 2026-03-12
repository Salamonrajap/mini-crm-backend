const prisma = require("../db/prisma");

exports.createContact = async (data, userId) => {

  return prisma.contact.create({
    data: {
      ...data,
      createdBy: userId
    }
  });

};

exports.getContacts = async (userId) => {

  return prisma.contact.findMany({
    where: {
      createdBy: userId
    }
  });

};

exports.updateContact = async (id, data) => {

  return prisma.contact.update({
    where: { id },
    data
  });

};

exports.deleteContact = async (id) => {

  return prisma.contact.delete({
    where: { id }
  });

};