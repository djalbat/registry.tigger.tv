"use strict";

const { asynchronousUtilities } = require("necessary");

const httpResponse = require("../httpResponse"),
      redirectOperation = require("../operation/redirect"),
      packumentOperation = require("../operation/packument"),
      unauthorizedOperation = require("../operation/unauthorized"),
      readParametersOperation = require("../operation/readParameters"),
      internalServerErrorOperation = require("../operation/internalServerError");

const { statusMessageFromStatusCode } = require("../utilities/status");

const { sequence } = asynchronousUtilities;

function packumentHandler(request, response) {
  const operations = [
          internalServerErrorOperation,
          unauthorizedOperation,
          readParametersOperation,
          packumentOperation,
          redirectOperation
        ],
        name = null,
        scope = null,
        packageName = null,
        statusCode = null,
        username = null,
        context = {
          request,
          response,
          name,
          scope,
          packageName,
          statusCode,
          username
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

module.exports = packumentHandler;
