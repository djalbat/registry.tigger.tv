"use strict";

const { S3Client, ListObjectsV2Command } = require("@aws-sdk/client-s3"),
      { asynchronousUtilities, configurationUtilities } = require("necessary");

const { DEFAULT_S3_PREFIX, DEFAULT_S3_MAX_KEYS } = require("../constants");

const { whilst } = asynchronousUtilities;

let client = null,
    bucket = null;

function listObjects(callback) {
  const error = null,
        objects = [],
        continuationToken = null,
        context = {
          error,
          objects,
          continuationToken
        };

  whilst(listObjectsOperation, () => {
    const { error, objects } = context;

    callback(error, objects);
  }, context);
}

module.exports = {
  listObjects
};

function listObjectsOperation(next, done, context) {
  const { continuationToken } = context,
        bucket = getBucket(),
        Bucket = bucket,  ///
        Prefix = DEFAULT_S3_PREFIX,
        MaxKeys = DEFAULT_S3_MAX_KEYS,
        input = {
          Bucket,
          Prefix,
          MaxKeys
        };

  if (continuationToken !== null) {
    const ContinuationToken = continuationToken; ///

    object.assign(input, {
      ContinuationToken
    });
  }

  const client = getClient(),
        listObjectsCommand = new ListObjectsV2Command(input);

  client.send(listObjectsCommand)
    .then((response) => {
      const { Contents = null } = response;

      if (Contents !== null) {
        const { objects } = context;

        Contents.forEach((Content) => {
          const { Key, Size, LastModified, ETag } = Content,
                key = Key,  ///
                size = Size,  ///
                eTag = ETag,  ///
                lastModified = LastModified,  ///
                object = {
                  key,
                  size,
                  eTag,
                  lastModified
                };

          objects.push(object);
        });
      }

      const { IsTruncated } = response;

      if (!IsTruncated) {
        done();

        return;
      }

      const { NextContinuationToken } = response,
            continuationToken = NextContinuationToken;  ///

      Object.assign(context, {
        continuationToken
      });

      next();
    })
    .catch((error) => {
      Object.assign(context, {
        error
      });

      done();
    });
}

function getClient() {
  if (client === null) {
    const { rc } = configurationUtilities,
          { s3 } = rc,
          configuration = s3, ///
          s3Client = new S3Client(configuration);

    client = s3Client;  ///
  }

  return client;
}

function getBucket() {
  if (bucket === null) {
    const { rc } = configurationUtilities,
          { s3Bucket } = rc;

    bucket = s3Bucket;  ///
  }

  return bucket;
}
