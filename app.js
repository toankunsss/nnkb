var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var authsRouter = require("./routes/auth.routes");
var tutorialsRouter = require("./routes/tutorial.routes");
var categoriesRouter = require("./routes/category.routes");
var usersRouter = require("./routes/users");
var authsRouter = require("./routes/auth.routes");
var tutorialsRouter = require("./routes/tutorial.routes");
var app = express();
// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// simple route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Asset Manager System  EPU of ITC.",
  });
});

// routes
app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/auth", authsRouter);
app.use("/tutorial", tutorialsRouter);
app.use("/category", categoriesRouter);

// Direct signin route without /auth prefix
app.post("/signin", require("./controllers/auth.controller").signin);
// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});
// set port, listen for requests
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});

module.exports = app;
