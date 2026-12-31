"use strict";

const { ACCESS_TOKEN_DELAY } = require('../constants');

const cache = new Map();

function store(accessToken, username) {
  cache.set(accessToken, username);

  const delay = ACCESS_TOKEN_DELAY;

  setTimeout(() => {
    invalidate(accessToken);
  }, delay);
}

function retrieve(accessToken) {
  const username = cache.get(accessToken) || null;

  return username;
}

function invalidate(accessToken) {
  const username = retrieve(accessToken);

  if (username === null) {
    return;
  }

  cache.delete(accessToken);
}

module.exports = {
  store,
  retrieve,
  invalidate
};
