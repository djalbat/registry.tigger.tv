"use strict";

const { App, JSONBodyParser } = require("subservience"),
      { configurationUtilities } = require("necessary");

const fallbackRouter = require("./router/fallback"),
      restrictedRouter = require("./router/restricted"),
      unrestrictedRouter = require("./router/unrestricted");

const { rc } = configurationUtilities;

rc();

const app = new App(),
      jsonBodyParser = new JSONBodyParser();

app.use(jsonBodyParser);

app.use(unrestrictedRouter);

app.use(restrictedRouter);

app.use(fallbackRouter);

module.exports = app;
