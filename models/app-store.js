'use strict';

import logger from '../utils/logger.js';
import JsonStore from './json-store.js';

const appStore = {
  store: new JsonStore('./models/app-store.json', { items: [] }),
 collection: 'items',
  getAllItems() {
    return this.store.findAll("items");
  },
  getItemById(id) {
    return this.store.findOneBy("items", (item) => item.id === id);
  },
};
export default appStore;
