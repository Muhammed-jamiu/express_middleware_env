function log(req, res, next) {
  const userLogin = { name: "Anate Muhammed" };
  if (typeof userLogin !== "string") {
    console.log("format not match");
  } else {
    console.log(userLogin);
  }
  next();
}

exports.log = log;
