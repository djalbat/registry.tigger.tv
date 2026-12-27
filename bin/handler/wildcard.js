"use strict";

const httpResponse = require("../httpResponse");

function wildcardHandler(request, response) {
  httpResponse.notFound(response);
}

module.exports = wildcardHandler;
