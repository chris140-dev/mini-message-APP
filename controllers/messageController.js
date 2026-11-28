const db = require("../db/queries");
const asyncHandler = require("../middleware/asyncHandler");
const {
  validateMessage,
  parseId,
  MAX_USERNAME,
  MAX_TEXT,
} = require("./validate");

const showMessages = asyncHandler(async (req, res) => {
  const messages = await db.getAllMessages();
  res.render("index", { title: "Mini Messageboard", messages });
});

function showNewForm(req, res) {
  res.render("form", {
    title: "New message",
    errors: [],
    values: { username: "", text: "" },
    MAX_USERNAME,
    MAX_TEXT,
  });
}

const createMessage = asyncHandler(async (req, res) => {
  const { values, errors } = validateMessage(req.body);

  if (errors.length > 0) {
    return res.status(400).render("form", {
      title: "New message",
      errors,
      values,
      MAX_USERNAME,
      MAX_TEXT,
    });
  }

  await db.insertMessage(values.username, values.text);
  res.redirect("/");
});

const showMessage = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const message = id ? await db.getMessageById(id) : undefined;

  if (!message) {
    return res.status(404).render("404", { title: "Message not found" });
  }
  res.render("message", { title: `Message from ${message.username}`, message });
});

module.exports = { showMessages, showNewForm, createMessage, showMessage };
