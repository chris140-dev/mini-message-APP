const db = require("../db/queries");
const asyncHandler = require("../middleware/asyncHandler");
const auth = require("../middleware/adminAuth");
const { parseId } = require("./validate");

function showLogin(req, res) {
  res.render("admin-login", { title: "Admin login", error: null });
}

function login(req, res) {
  if (auth.isLockedOut(req.ip)) {
    return res.status(429).render("admin-login", {
      title: "Admin login",
      error: "Too many attempts. Try again in 15 minutes.",
    });
  }

  if (!auth.passwordMatches(req.body?.password)) {
    auth.recordFailure(req.ip);
    return res.status(401).render("admin-login", {
      title: "Admin login",
      error: "Wrong password.",
    });
  }

  auth.clearFailures(req.ip);
  auth.startSession(req, res);
  res.redirect("/admin");
}

function logout(req, res) {
  auth.endSession(res);
  res.redirect("/admin/login");
}

const showInbox = asyncHandler(async (req, res) => {
  const messages = await db.getAllMessages();
  res.render("admin", { title: "Inbox", messages });
});

const deleteMessage = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  if (id) await db.deleteMessage(id);
  res.redirect("/admin");
});

module.exports = { showLogin, login, logout, showInbox, deleteMessage };
