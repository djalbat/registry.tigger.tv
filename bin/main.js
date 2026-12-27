"use strict";

const { configurationUtilities } = require("necessary");

const app = require("./app");

const { rc } = configurationUtilities,
      { port } = rc;

app.listen(port);
