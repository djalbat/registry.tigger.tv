"use strict";

const { asynchronousUtilities } = require("necessary");

const { isOk, internalServerError } = require("../utilities/status");

const { sequence } = asynchronousUtilities;

function executeOperations(operations, callback, context) {
  internalServerError(context);

  sequence(operations, () => {
    const ok = isOk(context);

    callback(ok);
  }, context);
}

module.exports = {
  executeOperations
};
