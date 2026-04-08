const env = process.env.NODE_ENV || "development";

module.exports = {
  isDev: env === "development",
  isProd: env === "production",
  isTest: env === "test",
};
