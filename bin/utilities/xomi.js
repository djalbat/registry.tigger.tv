"use strict";

const xomi = require("@djalbat/xomi");

const { configurationUtilities } = require("necessary");

const { rc } = configurationUtilities,
      { account: xomiAccount } = xomi;

function account(identityTokenOrUsername, callback) {
  const configuration = getConfiguration();

  xomiAccount(configuration, identityTokenOrUsername, callback);
}

module.exports = {
  account
};

function getConfiguration() {
  const { oAuth } = rc,
        { xomi } = oAuth,
        configuration = {
          ...xomi
        };

  return configuration;
}
