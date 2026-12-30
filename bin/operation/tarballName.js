"use strict";

const { tarballNameFromRequest } = require("../utilities/request");

function tarballNameOperation(next, done, context) {
  const { request } = context,
        tarballName = tarballNameFromRequest(request);

  Object.assign(context, {
    tarballName
  });

  next();
}

module.exports = tarballNameOperation;
