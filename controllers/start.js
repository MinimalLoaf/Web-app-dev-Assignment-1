'use strict';

import logger from "../utils/logger.js";

const start = {
  createView(request, response) {
    logger.info("Loading...");

 const viewData = {
  title: "Welcome!",
  id: "home",
};
    response.render("start", viewData);
  },
};

export default start;