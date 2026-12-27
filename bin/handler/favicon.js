"use strict";

const httpResponse = require("../httpResponse");

function faviconHandler(request, response) {
  httpResponse.noContent(response);
}

module.exports = faviconHandler;
