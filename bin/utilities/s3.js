"use strict";

const { readableUtilities } = require("subservience"),
      { headers, statusCodes, asynchronousUtilities, configurationUtilities } = require("necessary"),
      { S3Client, GetObjectCommand, PutObjectCommand, HeadObjectCommand, DeleteObjectCommand, ListObjectsV2Command } = require("@aws-sdk/client-s3");

const httpResponse = require("../httpResponse");

const { UTF_8, ERROR } = require("../constants");

const { whilst } = asynchronousUtilities,
      { contentFromReadable } = readableUtilities,
      { CONTENT_TYPE_HEADER, CONTENT_LENGTH_HEADER } = headers,
      { OK_200_STATUS_CODE, FORBIDDEN_403_STATUS_CODE, NOT_FOUND_404_STATUS_CODE } = statusCodes;

let client = null,
    bucket = null;

function listObjects(prefix, maximumKeys, callback) {
  const objects = [],
        context = {
          prefix,
          objects,
          maximumKeys
        };

  whilst(listObjectsOperation, () => {
    const { objects } = context;

    callback(objects);
  }, context);
}

function hasObject(prefix, key, callback) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = `${prefix}${key}`,
        command = new HeadObjectCommand({
          Bucket,
          Key
        });

  client.send(command)
    .then((result) => {
      const success = true;

      callback(success)
    })
    .catch((error) => {
      const { $metadata: metadata = null } = error;

      if (metadata !== null) {
        const { httpStatusCode } = metadata;

        if ((httpStatusCode == NOT_FOUND_404_STATUS_CODE) || (httpStatusCode == FORBIDDEN_403_STATUS_CODE)) {
          const success = false;

          callback(success);

          return;
        }
      }

      const success = null;

      console.log(error)

      callback(success);
    });
}

function readObject(prefix, key, callback) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = `${prefix}${key}`,
        command = new GetObjectCommand({
          Bucket,
          Key
        });

  client.send(command)
    .then((result) => {
      const { Body: stream = null } = result;

      if (stream === null) {
        const value = null;

        callback(value);

        return;
      }

      const readablel = stream; ///

      contentFromReadable(readablel, (content) => {
        const value = content.toString(UTF_8);

        callback(value);
      });
    })
    .catch((error) => {
      const { $metadata: metadata = null } = error;

      if (metadata !== null) {
        const { httpStatusCode } = metadata;

        if ((httpStatusCode == NOT_FOUND_404_STATUS_CODE) || (httpStatusCode == FORBIDDEN_403_STATUS_CODE)) {
          const value = null;

          callback(value);

          return;
        }
      }

      const value = null;

      console.log(error)

      callback(value);
    });
}

function writeObject(prefix, key, vlaue, contentType, callback) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = `${prefix}${key}`,
        Body = vlaue,
        ContentType = contentType,
        input = {
          Bucket,
          Key,
          Body,
          ContentType
        },
        putObjectCommand = new PutObjectCommand(input);

  client.send(putObjectCommand)
    .then((result) => {
      const success = true;

      callback(success);
    })
    .catch((error) => {
      const success = false;

      console.log(error)

      callback(success);
    });
}

function streamObject(prefix, key, response) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = `${prefix}${key}`,
        input = {
          Bucket,
          Key
        },
        getObjectCommand = new GetObjectCommand(input);

  client.send(getObjectCommand)
    .then((result) => {
      const { Body: stream, ContentType: contentType, ContentLength: contentLength } = result,
            statusCode = OK_200_STATUS_CODE,
            headers = {
              [CONTENT_TYPE_HEADER]: contentType,
              [CONTENT_LENGTH_HEADER]: contentLength
            };

      response.writeHead(statusCode, headers);

      stream.on(ERROR, () => {
        response.destroy();
      });

      stream.pipe(response);
    })
    .catch((error) => {
      const { $metadata: metadata = null } = error;

      if (metadata !== null) {
        const { httpStatusCode } = metadata;

        if ((httpStatusCode == NOT_FOUND_404_STATUS_CODE) || (httpStatusCode == FORBIDDEN_403_STATUS_CODE)) {
          httpResponse.notFound(response);

          return;
        }
      }

      console.log(error)

      httpResponse.internalServerError(response, error);
    });
}

function removeObject(prefix, key, callback) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = `${prefix}${key}`,
        input = {
          Bucket,
          Key
        },
        deleteObjectCommand = new DeleteObjectCommand(input);

  client.send(deleteObjectCommand)
    .then((result) => {
      const success = true;

      callback(success);
    })
    .catch((error) => {
      const success = false;

      console.log(error)

      callback(success);
    });
}

module.exports = {
  listObjects,
  hasObject,
  readObject,
  writeObject,
  streamObject,
  removeObject
};

function listObjectsOperation(next, done, context) {
  const { prefix, maximumKeys, continuationToken = null } = context,
        bucket = getBucket(),
        Bucket = bucket,  ///
        Prefix = prefix,  ///
        MaxKeys = maximumKeys,  ///
        input = {
          Bucket,
          Prefix,
          MaxKeys
        };

  if (continuationToken !== null) {
    const ContinuationToken = continuationToken; ///

    Object.assign(input, {
      ContinuationToken
    });

    delete context.continuationToken;
  }

  const client = getClient(),
        listObjectsCommand = new ListObjectsV2Command(input);

  client.send(listObjectsCommand)
    .then((result) => {
      let objects;

      const { Contents = null } = result;

      ({ objects } = context);

      if (Contents !== null) {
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

      const objectsLength = objects.length;

      if (objectsLength > maximumKeys) {
        const start = 0,
              end = maximumKeys;  ///

        objects = objects.slice(start, end);

        Object.assign(context, {
          objects
        });

        done();

        return;
      }

      const { IsTruncated } = result;

      if (!IsTruncated) {
        done();

        return;
      }

      const { NextContinuationToken } = result,
            continuationToken = NextContinuationToken;  ///

      Object.assign(context, {
        continuationToken
      });

      next();
    })
    .catch((error) => {
      console.log(error)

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
