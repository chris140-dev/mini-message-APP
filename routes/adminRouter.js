const { Router } = require("express");
const controller = require("../controllers/adminController");
const { requireAdmin } = require("../middleware/adminAuth");

const adminRouter = Router();

adminRouter.get("/login", controller.showLogin);
adminRouter.post("/login", controller.login);

adminRouter.post("/logout", requireAdmin, controller.logout);
adminRouter.get("/", requireAdmin, controller.showInbox);
adminRouter.post(
  "/messages/:id/delete",
  requireAdmin,
  controller.deleteMessage,
);

module.exports = adminRouter;
