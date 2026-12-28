"use strict";

const { packageNameFromRequest } = require("../utilities/request");

function packageNameOperation(next, done, context) {
  const { request } = context,
        packageName = packageNameFromRequest(request);

  Object.assign(context, {
    packageName
  });

  next();
}

module.exports = packageNameOperation;
