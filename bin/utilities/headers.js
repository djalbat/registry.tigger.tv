"use strict";

const { headers } = require("necessary");

const { ACCEPT_HEADER, CONTENT_TYPE_HEADER, CONTENT_LENGTH_HEADER } = headers;

function maskHeaders(headers) {
  const maskedHeaders = {},
        maskingHeaders = [
          ACCEPT_HEADER,
          CONTENT_TYPE_HEADER,
          CONTENT_LENGTH_HEADER
        ];

  forEachLowerCaseNameAndValue(headers, (lowerCaseName, value) => {
    const lowerCaseHeader = lowerCaseName,  ///
          maskingHeadersIncludesLowerCaseHeader = maskingHeaders.includes(lowerCaseHeader);

    if (maskingHeadersIncludesLowerCaseHeader) {
      maskedHeaders[lowerCaseName] = value;
    }
  });

  headers = maskedHeaders;  ///

  return headers;
}

module.exports = {
  maskHeaders
};

function forEachLowerCaseNameAndValue(headers, callback) {
  const ownPropertyNames = Object.getOwnPropertyNames(headers),
        names = ownPropertyNames;  ///

  names.forEach((name) => {
    const value = headers[ name ],
          lowerCaseName = name.toLowerCase();

    callback(lowerCaseName, value);
  });
}
