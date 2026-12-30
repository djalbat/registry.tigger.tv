"use strict";

const { contentTypes } = require("necessary");

const { getPrefix } = require("../utilities/prefix"),
      { getDistTagsKey } = require("../utilities/key"),
      { readObject, writeObject } = require("../utilities/s3");

const { APPLICATION_JSON_CONTENT_TYPE } = contentTypes;

function mergeDistTagsOperation(next, done, context) {
  const { distTags } = context,
        distTagsKey = getDistTagsKey(context),
        prefix = getPrefix(context),
        key = distTagsKey;  ///

  readObject(prefix, key, (value) => {
    let json;

    if (value !== null) {
      const jsonString = value; ///

      json = JSON.parse(jsonString);

      json = Object.assign({}, json, distTags);
    } else {
      json = distTags;  ///
    }

    const contentType = APPLICATION_JSON_CONTENT_TYPE,
          jsonString = JSON.stringify(json),
          prefix = getPrefix(context);

    value = jsonString; ///

    writeObject(prefix, key, value, contentType, (success) => {
      if (success) {
        next();

        return;
      }

      done();
    });
  });
}

module.exports = mergeDistTagsOperation;
