const contactService = require("../services/contactService");

exports.createContact = async (req, res) => {

  const contact = await contactService.createContact(
    req.body,
    req.user.id
  );

  res.json(contact);

};

exports.getContacts = async (req, res) => {

  const contacts = await contactService.getContacts(req.user.id);

  res.json(contacts);

};

exports.updateContact = async (req, res) => {

  const id = parseInt(req.params.id);

  const { name } = req.body;

  const updated = await prisma.contact.update({
    where: { id },
    data: { name }
  });

  res.json(updated);

};

exports.deleteContact = async (req, res) => {

  const id = parseInt(req.params.id);

  await prisma.contact.delete({
    where: { id }
  });

  res.json({ message: "Contact deleted" });

};