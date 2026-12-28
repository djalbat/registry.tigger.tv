"use strict";

const { setStatus, setHeaders } = require("../utilities/response");

function remoteResponseOperation(next, done, context) {
  const { response, remoteResponse } = context,
        { statusCode, headers } = remoteResponse;

  setStatus(response, statusCode);

  setHeaders(response, headers);

  remoteResponse.pipe(response);

  done();
}

module.exports = remoteResponseOperation;
