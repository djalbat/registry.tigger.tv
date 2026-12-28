"use strict";

const { get, set } = require("../cache/access"),
      { authorise } = require("../utilities/xomi"),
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

  const username = get(accessToken);

  if (username !== null) {
    Object.assign(context, {
      username
    });

    next();

    return;
  }

  authorise(accessToken, (error, message, username, emailAddress, identityToken) => {
    if (username === null) {
      unauthorized(context);

      done();

      return;
    }

    set(accessToken, username);

    Object.assign(context, {
      username
    });

    next();
  });
}

module.exports = unauthorizedOperation;
