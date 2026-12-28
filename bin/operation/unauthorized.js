"use strict";

const { unauthorized } = require("../utilities/status"),
      { accessTokenFromRequest } = require("../utilities/request");

function unauthorizedOperation(next, done, context) {
  const { request } = context,
        accessToken = accessTokenFromRequest(request);

  if (accessToken === null) {
    unauthorized(context);

    done();

    return;
  }

  Object.assign(context, {
    accessToken
  });

  next();
}

module.exports = unauthorizedOperation;
