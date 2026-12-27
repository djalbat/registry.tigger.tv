"use strict";

const httpResponse = require("../httpResponse");

function packageHandler(request, response) {
  httpResponse.notFound(response);
}

module.exports = packageHandler;
