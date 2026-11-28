const { Router } = require("express");
const controller = require("../controllers/messageController");

const indexRouter = Router();

indexRouter.get("/", controller.showMessages);
indexRouter.get("/new", controller.showNewForm);
indexRouter.post("/new", controller.createMessage);
indexRouter.get("/messages/:id", controller.showMessage);

module.exports = indexRouter;
