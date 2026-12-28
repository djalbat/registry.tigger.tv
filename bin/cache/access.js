"use strict";

const { ACCESS_TOKEN_DELAY } = require('../constants');

const accessCache = new Map();

function get(accessToken) {
  const username = accessCache[accessToken] || null;

  return username;
}

function set(accessToken, username) {
  accessCache[accessToken] = username;

  const delay = ACCESS_TOKEN_DELAY;

  setTimeout(() => {
    remove(accessToken);
  }, delay);
}

function remove(accessToken) {
  const username = get(accessToken);

  if (username === null) {
    return;
  }

  delete accessCache[accessToken];
}

module.exports = {
  get,
  set,
  remove
};
