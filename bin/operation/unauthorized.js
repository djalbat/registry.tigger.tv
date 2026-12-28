"use strict";

const { authorise } = require("../utilities/xomi"),
      { unauthorized } = require("../utilities/status"),
      { accessTokenFromRequest } = require("../utilities/request");

function unauthorizedOperation(next, done, context) {
  const { request } = context,
        accessToken = accessTokenFromRequest(request);

  if (accessToken === null) {
    unauthorized(context);

    done();

    return;
  }

  authorise(accessToken, (error, message, username, emailAddress, identityToken) => {
    debugger

    next();
  });
}

module.exports = unauthorizedOperation;
