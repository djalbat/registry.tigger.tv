"use strict";

const { internalServerError } = require("../utilities/status");

function internalServerErrorOperation(next, done, context) {
  internalServerError(context);

  next();
}

module.exports = internalServerErrorOperation;
