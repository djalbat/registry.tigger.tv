"use strict";

const { statusCodes } = require("necessary");

const httpResponse = require("../httpResponse");

const { statusMessageFromStatusCode } = require("../utilities/status");

const { OK_200_STATUS_CODE } = statusCodes;

function healthCheckHandler(request, response, next) {
  const statusCode = OK_200_STATUS_CODE,
        statusMessage = statusMessageFromStatusCode(statusCode),
        text = statusMessage; ///

  httpResponse.plain(response, text, statusCode);
}

module.exports = healthCheckHandler;