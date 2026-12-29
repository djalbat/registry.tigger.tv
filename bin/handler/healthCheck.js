"use strict";

const { statusCodes } = require("necessary");

const httpResponse = require("../httpResponse");

const { listObjects } = require("../utilities/s3"),
      { statusMessageFromStatusCode } = require("../utilities/status");

const { OK_200_STATUS_CODE } = statusCodes;

function healthCheckHandler(request, response) {
  const statusCode = OK_200_STATUS_CODE,
        statusMessage = statusMessageFromStatusCode(statusCode),
        text = statusMessage; ///

  listObjects((error, objects) => {
    const objectsString = JSON.stringify(objects),
          text = objectsString; ///

    httpResponse.plain(response, text, statusCode);
  });
}

module.exports = healthCheckHandler;