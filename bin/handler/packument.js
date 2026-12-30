"use strict";

const { asynchronousUtilities } = require("necessary");

const okOperation = require("../operation/ok"),
      unauthorizedOperation = require("../operation/unauthorized"),
      remoteRequestOperation = require("../operation/remoteRequest"),
      remoteResponseOperation = require("../operation/remoteResponse"),
      readParametersOperation = require("../operation/readParameters"),
      internalServerErrorOperation = require("../operation/internalServerError");

const { statusMessageFromStatusCode } = require("../utilities/status");

const { sequence } = asynchronousUtilities;

function packumentHandler(request, response) {
  const operations = [
          internalServerErrorOperation,
          unauthorizedOperation,
          readParametersOperation,
          remoteRequestOperation,
          remoteResponseOperation,
          okOperation
        ],
        name = null,
        scope = null,
        packageName = null,
        remoteResponse = null,
        username = null,
        context = {
          request,
          response,
          name,
          scope,
          packageName,
          remoteResponse,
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
