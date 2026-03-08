'use strict';

import express from 'express';
import logger from "./utils/logger.js";

const router = express.Router();

// add your own routes below
import details from "./controllers/details.js";
router.get("/item/:id", details.createView);

import dashboard from "./controllers/dashboard.js";
router.get("/dashboard", dashboard.createView);

import start from './controllers/start.js';
router.get('/', start.createView);

export default router;