"use strict";

const { contentTypes } = require("necessary");

const { DIST_TAGS } = require("../constants"),
      { readObject, writeObject } = require("../utilities/s3");

const { APPLICATION_JSON_CONTENT_TYPE } = contentTypes;

function mergeDistTagsOperation(next, done, context) {
  const { packageName, distTags } = context,
        key = `${packageName}/${DIST_TAGS}.json`;

  readObject(key, (value) => {
    let json;

    if (value !== null) {
      const jsonString = value; ///

      json = JSON.parse(jsonString);

      json = Object.assign({}, json, distTags);
    } else {
      json = distTags;  ///
    }

    const contentType = APPLICATION_JSON_CONTENT_TYPE,
          jsonString = JSON.stringify(json);

    value = jsonString; ///

    writeObject(key, value, contentType, (success) => {
      if (success) {
        next();

        return;
      }

      done();
    });
  });
}

module.exports = mergeDistTagsOperation;
