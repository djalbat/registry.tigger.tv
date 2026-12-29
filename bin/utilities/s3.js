"use strict";

const { headers, statusCodes, asynchronousUtilities, configurationUtilities } = require("necessary"),
      { S3Client, GetObjectCommand, PutObjectCommand, HeadObjectCommand, DeleteObjectCommand, ListObjectsV2Command } = require("@aws-sdk/client-s3");

const httpResponse = require("../httpResponse");

const { END, DATA, ERROR, CLOSE, UTF_8, NOT_FOUND, EMPTY_STRING, DEFAULT_S3_PREFIX, DEFAULT_S3_MAX_KEYS } = require("../constants");

const { whilst } = asynchronousUtilities,
      { CONTENT_TYPE_HEADER, CONTENT_LENGTH_HEADER } = headers,
      { OK_200_STATUS_CODE, NOT_FOUND_404_STATUS_CODE } = statusCodes;

let client = null,
    bucket = null;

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
    .then((response) => {
      const success = true;

      callback(success);
    })
    .catch((error) => {
      const success = false;

      callback(success);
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
    .then((response) => {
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
    .then((remoteResponse) => {
      const { Body: stream = null } = remoteResponse;

      if (stream === null) {
        const content = EMPTY_STRING;

        callback(content);

        return;
      }

      const { transformToString = null } = stream;

      if (transformToString !== null) {
        stream.transformToString(UTF_8)
          .then((string) => {
            const content = string; ///

            callback(content);
          })
          .catch((error) => {
            const content = null;

            callback(content);
          });

        return;
      }

      const chunks = [];

      stream.on(ERROR, (error) => {
        const content = null;

        callback(content);
      });

      stream.on(DATA, (chunk) => {
        chunks.push(chunk);
      });

      stream.on(END, () => {
        const content = Buffer.concat(chunks).toString(UTF_8);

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
    .then((remoteResponse) => {
      const { Body: stream, ContentType: contentType, ContentLength: contentLength } = remoteResponse,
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

function listObjects(callback) {
  const objects = [],
        continuationToken = null,
        context = {
          objects,
          continuationToken
        };

  whilst(listObjectsOperation, () => {
    const { objects } = context;

    callback(objects);
  }, context);
}

module.exports = {
  hasObject,
  addObject,
  removeObject,
  readObject,
  streamObject,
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
