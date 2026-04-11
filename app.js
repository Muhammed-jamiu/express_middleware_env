const config = require("config");
const express = require("express");
//const Joi = require("joi");
const studentsRouter = require("./routes/students");
const app = express();
const helmet = require("helmet");
const morgan = require("morgan");

// accessing the port value from the .env file
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.send(
    `Server is running on port ${PORT} and name is ${process.env.NAME} and env is ${process.env.NODE_ENV} and the password is ${process.env.PASSWORD}`,
  );
});

//use  middleware
app.use(express.json());
app.use(helmet());
app.use(morgan("tiny"));
app.use("/api/students", studentsRouter);
// app.use(logger);
// config module usage
console.log("App Name: " + config.get("name"));

//environment variable setup

// the two ways to get current environment mood
const getEnv = app.get("env"); // first way to get the env mood, if not set it return development env, because express set the default env to development
const env = process.env.NODE_ENV || "production"; // second way to get the env mood

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
