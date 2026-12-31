"use strict";

const cache = new Map();

function store(packageName, packument) {
  cache.set(packageName, packument);
}

function retrieve(packageName) {
  const packument = cache.get(packageName) || null;

  return packument;
}

function invalidate(packageName) {
  const packument = retrieve(packageName);

  if (packument === null) {
    return;
  }

  cache.delete(packageName);
}

module.exports = {
  store,
  retrieve,
  invalidate
};
