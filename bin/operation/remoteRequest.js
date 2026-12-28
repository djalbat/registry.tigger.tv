"use strict";

const { Readable } = require("stream"),
      { requestUtilities } = require("necessary");

const { badGateway } = require("../utilities/status"),
      { maskHeaders } = require("../utilities/headers"),
      { REMOTE_NPM_REGISTRY_HOST } = require("../constants");

const { createRequest: createRemoteRequest } = requestUtilities;

function remoteRequestOperation(next, done, context) {
  const { request } = context,
        { query, method, pathname } = request,
        host = REMOTE_NPM_REGISTRY_HOST, ///
        uri = pathname; ///

  let { headers } = request;

  headers = maskHeaders(headers);

  const remoteRequest = createRemoteRequest(host, uri, query, method, headers, (error, remoteResponse) => {
    if (error) {
      badGateway(context);

      done();

      return;
    }

    Object.assign(context, {
      remoteResponse
    });

    next();
  });

  request.pipe(remoteRequest);
}

module.exports = remoteRequestOperation;
