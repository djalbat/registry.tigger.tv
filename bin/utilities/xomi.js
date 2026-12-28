"use strict";

const xomi = require("@djalbat/xomi");

const { configurationUtilities } = require("necessary");

const { rc } = configurationUtilities,
      { authenticate } = xomi;

function authorise(accessToken, callback) {
  const configuration = getConfiguration();

  authenticate.authorise(configuration, accessToken, callback);
}

module.exports = {
  authorise
};

function getConfiguration() {
  const { oAuth } = rc,
        { xomi } = oAuth,
        configuration = {
          ...xomi
        };

  return configuration;
}
