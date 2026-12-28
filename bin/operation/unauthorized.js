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
    if (username == null) {
      unauthorized(context);

      done();

      return;
    }

    Object.assign(context, {
      username
    });

    console.log(username)

    next();
  });
}

module.exports = unauthorizedOperation;
