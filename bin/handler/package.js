"use strict";

const okOperation = require("../operation/ok"),
      packagenameOperation = require("../operation/packageName"),
      unauthorizedOperation = require("../operation/unauthorized"),
      remoteRequestOperation = require("../operation/remoteRequest"),
      remoteResponseOperation = require("../operation/remoteResponse");

const { executeOperations } = require("../utilities/operations");

function packageHandler(request, response) {
  const operations = [
          // packagenameOperation,
          unauthorizedOperation,
          remoteRequestOperation,
          remoteResponseOperation,
          // okOperation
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

  executeOperations(operations, (ok) => {
    // const { statusCode } = context;
    //
    // if (!ok) {
    //   debugger
    //
    //   return;
    // }
    //
    // debugger
  }, context);
}

module.exports = packageHandler;
