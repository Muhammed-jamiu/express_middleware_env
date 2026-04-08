const env = process.env.NODE_ENV || "development";

const envOptions = {
  isDev: env === "development",
  isProd: env === "production",
  isTest: env === "test",
};

module.exports = envOptions;
