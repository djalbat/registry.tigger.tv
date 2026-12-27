"use strict";

const { headers, statusCodes, contentTypes } = require("necessary");

const { LOCATION_HEADER, CONTENT_TYPE_HEADER } = headers,
      { NO_CONTENT_204_STATUS_CODE, FOUND_302_STATUS_CODE } = statusCodes,
      { TEXT_HTML_CONTENT_TYPE, TEXT_PLAIN_CONTENT_TYPE, APPLICATION_JSON_CONTENT_TYPE } = contentTypes;

function html(response, html, statusCode) {
  const headers = {
          [CONTENT_TYPE_HEADER]: TEXT_HTML_CONTENT_TYPE
        },
        content = html;  ///

  response.writeHead(statusCode, headers);

  response.end(content);
}

function json(response, json, statusCode) {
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

module.exports = {
  html,
  json,
  plain,
  notFound,
  redirect,
  noContent
};
