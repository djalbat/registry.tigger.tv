"use strict";

const { setStatus, setHeaders } = require("../utilities/response");

function remoteResponseOperation(next, done, context) {
  let statusCode;

  const { response, remoteResponse } = context,
        { headers } = remoteResponse;

  ({ statusCode } = remoteResponse);

  console.log(statusCode)

  setStatus(response, statusCode);

  setHeaders(response, headers);

  remoteResponse.pipe(response);

  statusCode = null;

  Object.assign(context, {
    statusCode
  });

  done();
}

module.exports = remoteResponseOperation;
