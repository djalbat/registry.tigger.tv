"use strict";

const { asynchronousUtilities } = require("necessary");

const redirectOperation = require("../operation/redirect"),
      unauthorizedOperation = require("../operation/unauthorized"),
      internalServerErrorOperation = require("../operation/internalServerError");

const { statusMessageFromStatusCode } = require("../utilities/status");

const { sequence } = asynchronousUtilities;

function tarballHandler(request, response) {
  const operations = [
          internalServerErrorOperation,
          unauthorizedOperation,
          redirectOperation
        ],
        statusCode = null,
        context = {
          request,
          response,
          statusCode
        };

  sequence(operations, () => {
    const { statusCode } = context;

    if (statusCode === null) {
      return;
    }

    const statusMessage = statusMessageFromStatusCode(statusCode),
          text = statusMessage; ///

    httpResponse.plain(response, text, statusCode);
  }, context);
}

module.exports = tarballHandler;
