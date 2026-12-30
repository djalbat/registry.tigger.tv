"use strict";

const { asynchronousUtilities } = require("necessary");

const { getPrefix } = require("../utilities/prefix"),
      { listObjects, readObject } = require("../utilities/s3"),
      { DIST_TAGS, EMPTY_STRING, JSON_EXTENSION, GET_PACKUMENT_MAXIMUM_KEYS} = require("../constants");

const { sequence, forEach } = asynchronousUtilities;

function getPackument(context, callback) {
  const operations = [
          listObjectsOperation,
          readObjectsOperation,
          packumentOperation
        ],
        values = null,
        objects = null,
        packument = null;

  Object.assign(context, {
    values,
    objects,
    packument
  });

  sequence(operations, () => {
    const { packument } = context;

    delete context.values;
    delete context.objects;
    delete context.packument;

    callback(packument)
  }, context);
}

module.exports = {
  getPackument
};

function listObjectsOperation(next, done, context) {
  const prefix = getPrefix(context),
        maximumKeys = GET_PACKUMENT_MAXIMUM_KEYS;

  listObjects(prefix, maximumKeys, (objects) => {
    if (objects === null) {
      done();

      return;
    }

    objects = objects.filter((object) => {
      const { key } = object,
            keyEndsWithJSONExtension = key.endsWith(JSON_EXTENSION);

      if (keyEndsWithJSONExtension) {
        return true;
      }
    });

    Object.assign(context, {
      objects
    });

    next();
  });
}

function readObjectsOperation(next, done, context) {
  const { objects } = context,
        keys = objects.map((object) => {
      const { key } = object;

      return key;
    }),
        values = [];

  Object.assign(context, {
    values
  });

  forEach(keys, readObjectOperation, () => {
    const { values } = context;

    if (values === null) {
      done();

      return;
    }

    next();
  }, context);
}

function readObjectOperation(key, next, done, context) {
  const prefix = EMPTY_STRING;  ///

  readObject(prefix, key, (value) => {
    if (value === null) {
      const values = null;

      Object.assign(context, {
        values
      });

      done();

      return;
    }

    const { values } = context;

    values.push(value);

    next();
  }, context);
}

function packumentOperation(next, done, context) {
  const { values, packageName } = context,
        name = packageName, ///
        versions = {},
        packument = {
          name,
          versions
        };

  values.forEach((value) => {
    const json = JSON.parse(value),
          { version = null } = json;

    if (version === null) {
      packument[DIST_TAGS] = json;
    } else {
      versions[version] = json;
    }
  });

  Object.assign(context, {
    packument
  });

  next();
}