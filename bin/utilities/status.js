"use strict";

const { statusCodes, statusMessages } = require("necessary");

const { OK_200_STATUS_CODE,
        NOT_FOUND_404_STATUS_CODE,
        FORBIDDEN_403_STATUS_CODE,
        BAD_GATEWAY_502_STATUS_CODE,
        UNAUTHORIZED_401_STATUS_CODE,
        NOT_ACCEPTABLE_406_STATUS_CODE,
        INTERNAL_SERVER_ERROR_500_STATUS_CODE } = statusCodes,
      { OK_200_STATUS_MESSAGE,
        NOT_FOUND_404_STATUS_MESSAGE,
        FORBIDDEN_403_STATUS_MESSAGE,
        BAD_GATEWAY_502_STATUS_MESSAGE,
        UNAUTHORIZED_401_STATUS_MESSAGE,
        NOT_ACCEPTABLE_406_STATUS_MESSAGE,
        INTERNAL_SERVER_ERROR_500_STATUS_MESSAGE } = statusMessages;

const statusMap = {
  [ OK_200_STATUS_CODE ]: OK_200_STATUS_MESSAGE,
  [ NOT_FOUND_404_STATUS_CODE ]: NOT_FOUND_404_STATUS_MESSAGE,
  [ FORBIDDEN_403_STATUS_CODE ]: FORBIDDEN_403_STATUS_MESSAGE,
  [ BAD_GATEWAY_502_STATUS_CODE ]: BAD_GATEWAY_502_STATUS_MESSAGE,
  [ UNAUTHORIZED_401_STATUS_CODE ]: UNAUTHORIZED_401_STATUS_MESSAGE,
  [ NOT_ACCEPTABLE_406_STATUS_CODE ]: NOT_ACCEPTABLE_406_STATUS_MESSAGE,
  [ INTERNAL_SERVER_ERROR_500_STATUS_CODE ]: INTERNAL_SERVER_ERROR_500_STATUS_MESSAGE
};

function isOk(context) {
  const { statusCode = null } = context,
        ok = (statusCode === OK_200_STATUS_CODE);

  return ok;
}
function isUnauthorized(context) {
  const { statusCode = null } = context,
        authorized = (statusCode === UNAUTHORIZED_401_STATUS_CODE);

  return authorized;
}

function ok(context) { assign(context, OK_200_STATUS_CODE); }
function notFound(context) { assign(context, NOT_FOUND_404_STATUS_CODE); }
function forbidden(context) { assign(context, FORBIDDEN_403_STATUS_CODE); }
function badGateway(context) { assign(context, BAD_GATEWAY_502_STATUS_CODE); }
function unauthorized(context) { assign(context, UNAUTHORIZED_401_STATUS_CODE); }
function notAcceptable(context) { assign(context, NOT_ACCEPTABLE_406_STATUS_CODE); }
function internalServerError(context) { assign(context, INTERNAL_SERVER_ERROR_500_STATUS_CODE); }

function statusMessageFromStatusCode(statusCode) {
  const statusMessage = statusMap[statusCode];

  return statusMessage;
}

module.exports = {
  isOk,
  isUnauthorized,
  ok,
  notFound,
  forbidden,
  badGateway,
  unauthorized,
  notAcceptable,
  internalServerError,
  statusMessageFromStatusCode
};

function assign(context, statusCode) {
  Object.assign(context, {
    statusCode
  });
}
