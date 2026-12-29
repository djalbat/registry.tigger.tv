"use strict";

const { readableUtilities } = require("subservience"),
      { headers, statusCodes, asynchronousUtilities, configurationUtilities } = require("necessary"),
      { S3Client, GetObjectCommand, PutObjectCommand, HeadObjectCommand, DeleteObjectCommand, ListObjectsV2Command } = require("@aws-sdk/client-s3");

const httpResponse = require("../httpResponse");

const { UTF_8, ERROR, CLOSE, NOT_FOUND, EMPTY_STRING, DEFAULT_S3_PREFIX, DEFAULT_S3_MAX_KEYS } = require("../constants");

const { whilst } = asynchronousUtilities,
      { contentFromReadable } = readableUtilities,
      { CONTENT_TYPE_HEADER, CONTENT_LENGTH_HEADER } = headers,
      { OK_200_STATUS_CODE, NOT_FOUND_404_STATUS_CODE } = statusCodes;

let client = null,
    bucket = null;

function listObjects(callback) {
  const objects = [],
        context = {
          objects
        };

  whilst(listObjectsOperation, () => {
    const { objects } = context;

    callback(objects);
  }, context);
}

function hasObject(key, callback) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = key,
        command = new HeadObjectCommand({
          Bucket,
          Key
        });

  client.send(command)
    .then(() => {
      const object = true;

      callback(object);
    })
    .catch((error) => {
      const { name } = error;

      if (name === NOT_FOUND) {
        const object = false;

        callback(object);

        return;
      }

      const { $metadata: metadata = null } = error;

      if (metadata !== null) {
        const { httpStatusCode } = metadata;

        if (httpStatusCode == NOT_FOUND_404_STATUS_CODE) {
          const object = false;

          callback(object);

          return;
        }
      }

      const object = null;

      callback(object);
    });
}

function addObject(key, body, contentType, callback) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = key,
        Body = body,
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

      callback(success);
    });
}

function readObject(key, callback) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = key,  ///
        command = new GetObjectCommand({
          Bucket,
          Key
        });

  client.send(command)
    .then((result) => {
      const { Body: stream = null } = result;

      if (stream === null) {
        const content = EMPTY_STRING;

        callback(content);

        return;
      }

      const readablel = stream; ///

      contentFromReadable(readablel, (buffer) => {
        const content = buffer.toString(UTF_8);

        callback(content);
      });
    })
    .catch((error) => {
      const content = null;

      callback(content);
    });
}

function streamObject(key, response) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = key,  ///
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

      stream.on(CLOSE, () => {
        response.destroy();
      });

      stream.pipe(response);
    })
    .catch((error) => {
      const { name } = error;

      if (name === NOT_FOUND) {
        httpResponse.notFound(response);

        return;
      }

      const { $metadata: metadata = null } = error;

      if (metadata !== null) {
        const { httpStatusCode } = metadata;

        if (httpStatusCode == NOT_FOUND_404_STATUS_CODE) {
          httpResponse.notFound(response);

          return;
        }
      }

      httpResponse.internalServerError(response, error);
    });
}

function removeObject(key, callback) {
  const client = getClient(),
        bucket = getBucket(),
        Bucket = bucket,  ///
        Key = key,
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

      callback(success);
    });
}

module.exports = {
  listObjects,
  hasObject,
  addObject,
  readObject,
  streamObject,
  removeObject
};

function listObjectsOperation(next, done, context) {
  const { continuationToken = null } = context,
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

    delete context.continuationToken;
  }

  const client = getClient(),
        listObjectsCommand = new ListObjectsV2Command(input);

  client.send(listObjectsCommand)
    .then((result) => {
      const { Contents = null } = result;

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
