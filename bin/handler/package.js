"use strict";

const okOperation = require("../operation/ok"),
      unauthorizedOperation = require("../operation/unauthorized");

const { executeOperations } = require("../utilities/operations");

function packageHandler(request, response) {
  const operations = [
          unauthorizedOperation,
          okOperation
        ],
        context = {
          request,
          response
        };

  executeOperations(operations, (ok) => {
    const { statusCode } = context;

    if (!ok) {
      debugger

      return;
    }

    debugger
  }, context);
}

module.exports = packageHandler;
