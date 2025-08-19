// utils/driver.js
const { Builder } = require('selenium-webdriver');
const edge = require('selenium-webdriver/edge');

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173';
const HEADLESS = process.env.HEADLESS ? true : false;

function buildDriver() {
  const options = new edge.Options();
  if (HEADLESS) options.addArguments('--headless=new');
  options.addArguments('--window-size=1280,900');

  return new Builder().forBrowser('MicrosoftEdge').setEdgeOptions(options).build();
}

module.exports = { buildDriver, BASE_URL };
