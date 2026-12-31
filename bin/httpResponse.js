"use strict";

const { headers, statusCodes, contentTypes } = require("necessary");

const { LOCATION_HEADER, CONTENT_TYPE_HEADER } = headers,
      { TEXT_PLAIN_CONTENT_TYPE, APPLICATION_JSON_CONTENT_TYPE } = contentTypes,
      { OK_200_STATUS_CODE, NO_CONTENT_204_STATUS_CODE, FOUND_302_STATUS_CODE, INTERNAL_SERVER_ERROR_500_STATUS_CODE } = statusCodes;

function json(response, json, statusCode = OK_200_STATUS_CODE) {
  const jsonString = JSON.stringify(json),
        headers = {
          [CONTENT_TYPE_HEADER]: APPLICATION_JSON_CONTENT_TYPE
        },
        content = jsonString; ///

  response.writeHead(statusCode, headers);

  response.end(content);
}

function plain(response, text, statusCode) {
  const headers = {
          [CONTENT_TYPE_HEADER]: TEXT_PLAIN_CONTENT_TYPE
        },
        content = text;  ///

  response.writeHead(statusCode, headers);

  response.end(content);
}

function redirect(response, location) {
  const statusCode = FOUND_302_STATUS_CODE,
        headers = {
          [LOCATION_HEADER]: location
        };

  response.writeHead(statusCode, headers);

  response.end();
}

function notFound(response) {
  const statusCode = FOUND_302_STATUS_CODE,
        headers = {};

  response.writeHead(statusCode, headers);

  response.end();
}

function noContent(response) {
  const statusCode = NO_CONTENT_204_STATUS_CODE,
    headers = {};

  response.writeHead(statusCode, headers);

  response.end();
}

function internalServerError(response, error) {
  const statusCode = INTERNAL_SERVER_ERROR_500_STATUS_CODE,
        headers = {};

  response.writeHead(statusCode, headers);

  response.end();
}

module.exports = {
  json,
  plain,
  notFound,
  redirect,
  noContent,
  internalServerError
};
