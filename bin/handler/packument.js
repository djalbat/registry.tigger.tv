"use strict";

const { asynchronousUtilities } = require("necessary");

const okOperation = require("../operation/ok"),
      packagenameOperation = require("../operation/packageName"),
      unauthorizedOperation = require("../operation/unauthorized"),
      remoteRequestOperation = require("../operation/remoteRequest"),
      remoteResponseOperation = require("../operation/remoteResponse"),
      internalServerErrorOperation = require("../operation/internalServerError");

const { statusMessageFromStatusCode } = require("../utilities/status");

const { sequence } = asynchronousUtilities;

function packumentHandler(request, response) {
  const operations = [
          internalServerErrorOperation,
          unauthorizedOperation,
          packagenameOperation,
          remoteRequestOperation,
          remoteResponseOperation,
          okOperation
        ],
        remoteResponse = null,
        packageName = null,
        username = null,
        context = {
          request,
          response,
          username,
          packageName,
          remoteResponse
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
