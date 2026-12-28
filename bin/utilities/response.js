"use strict";

const { headers } = require("necessary");

const { TRANSFER_ENCODING_HEADER } = headers;

function setStatus(response, statusCode) {
  Object.assign(response, {
    statusCode
  });
}

function setHeader(response, name, value) {
  response.setHeader(name, value);
}

function setHeaders(response, headers) {
  for (const name in headers) {
    const lowerCaseName = name.toLowerCase(),
          lowerCaseTransferEncodingHeader = TRANSFER_ENCODING_HEADER.toLowerCase();

    if (lowerCaseName !== lowerCaseTransferEncodingHeader) {
      const value = headers[name];

      setHeader(response, name, value);  ///
    }
  }
}

module.exports = {
  setStatus,
  setHeader,
  setHeaders
};
