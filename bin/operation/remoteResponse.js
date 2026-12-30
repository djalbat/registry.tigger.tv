"use strict";

const { forwardStatus, forwardHeaders } = require("../utilities/response");

function remoteResponseOperation(next, done, context) {
  const { response, remoteResponse } = context;

  forwardStatus(response, remoteResponse);

  forwardHeaders(response, remoteResponse);

  remoteResponse.pipe(response);

  const statusCode = null;

  Object.assign(context, {
    statusCode
  });

  done();
}

module.exports = remoteResponseOperation;
