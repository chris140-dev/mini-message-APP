require("dotenv").config();

const path = require("node:path");
const express = require("express");

const indexRouter = require("./routes/indexRouter");
const apiRouter = require("./routes/apiRouter");
const adminRouter = require("./routes/adminRouter");
const app = express();
app.set("trust proxy", 1);
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.locals.formatDate = (value) =>
  new Date(value).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/api", apiRouter);
app.use("/admin", adminRouter);
app.use("/", indexRouter);

app.use((req, res) => {
  if (req.originalUrl.startsWith("/api")) {
    return res.status(404).json({ error: "Not found" });
  }
  res.status(404).render("404", { title: "Page not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }

  if (req.originalUrl.startsWith("/api")) {
    return res.status(500).json({ error: "Something went wrong" });
  }
  res.status(500).render("error", { title: "Server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mini Message Board running at http://localhost:${PORT}`);
});
