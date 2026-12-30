"use strict";

const { nameFromRequest, scopeFromRequest, packageNameFromRequest } = require("../utilities/request");

function readParametersOperation(next, done, context) {
  const { request } = context,
        name = nameFromRequest(request),
        scope = scopeFromRequest(request),
        packageName = packageNameFromRequest(request);

  Object.assign(context, {
    name,
    scope,
    packageName
  });

  next();
}

module.exports = readParametersOperation;
