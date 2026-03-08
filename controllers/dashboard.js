'use strict';

import logger from "../utils/logger.js";
import appStore from "../models/app-store.js";

const dashboard = {
  createView(request, response) {
    logger.info("Loading. Pls wait :)!");
   const viewData = {
  title: "Games Dashboard",
  id: "dashboard",
  items: appStore.getAllItems(),
};
    response.render("dashboard", viewData);
  },
};

export default dashboard;