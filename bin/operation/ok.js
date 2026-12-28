"use strict";

const { ok } = require("../utilities/status");

function okOperation(next, done, context) {
  ok(context);

  next();
}

module.exports = okOperation;
