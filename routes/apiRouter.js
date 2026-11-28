const { Router } = require("express");
const controller = require("../controllers/apiController");

const apiRouter = Router();

apiRouter.use((req, res, next) => {
  const origin = process.env.CORS_ORIGIN;
  if (origin) {
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return res.sendStatus(204);
  }
  next();
});

apiRouter.get("/messages", controller.listMessages);
apiRouter.get("/messages/:id", controller.getMessage);
apiRouter.post("/messages", controller.createMessage);

module.exports = apiRouter;
