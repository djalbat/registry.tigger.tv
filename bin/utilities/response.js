"use strict";

const { headers } = require("necessary");

const { TRANSFER_ENCODING_HEADER } = headers;

function forwardStatus(response, remoteResponse) {
  const { statusCode } = remoteResponse;

  Object.assign(response, {
    statusCode
  });
}

function forwardHeaders(response, remoteResponse) {
  const { headers } = remoteResponse;

  for (const name in headers) {
    const lowerCaseName = name.toLowerCase(),
          lowerCaseTransferEncodingHeader = TRANSFER_ENCODING_HEADER.toLowerCase();

    if (lowerCaseName !== lowerCaseTransferEncodingHeader) {
      const value = headers[name];

      response.setHeader(name, value);
    }
  }
}

module.exports = {
  forwardStatus,
  forwardHeaders
};
