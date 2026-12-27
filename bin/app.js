"use strict";

const { App, JSONBodyParser } = require("subservience"),
      { configurationUtilities } = require("necessary");

const unrestrictedRouter = require("./router/unrestricted");

const { rc } = configurationUtilities;

rc();

const app = new App(),
      jsonBodyParser = new JSONBodyParser();

app.use(jsonBodyParser);

app.use(unrestrictedRouter);

module.exports = app;
