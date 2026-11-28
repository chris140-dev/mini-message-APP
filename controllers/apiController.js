const db = require("../db/queries");
const asyncHandler = require("../middleware/asyncHandler");
const { validateMessage, parseId } = require("./validate");

const listMessages = asyncHandler(async (req, res) => {
  const messages = await db.getAllMessages();
  res.json(messages);
});

const getMessage = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const message = id ? await db.getMessageById(id) : undefined;

  if (!message) return res.status(404).json({ error: "Message not found" });
  res.json(message);
});

const createMessage = asyncHandler(async (req, res) => {
  const { values, errors } = validateMessage(req.body);
  if (errors.length > 0) return res.status(400).json({ errors });

  const message = await db.insertMessage(values.username, values.text);
  res.status(201).json(message);
});

module.exports = { listMessages, getMessage, createMessage };
