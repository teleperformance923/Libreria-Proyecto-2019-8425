
const fs = require('fs');
const path = require('path');
const { until, By } = require('selenium-webdriver');

let STEP_COUNTER = 0;
function resetStepCounter() { STEP_COUNTER = 0; }
function nextStepIndex() { STEP_COUNTER += 1; return String(STEP_COUNTER).padStart(2, '0'); }

async function $(driver, locator, timeout = 10000) {
  await driver.wait(until.elementLocated(locator), timeout);
  const el = await driver.findElement(locator);
  await driver.wait(until.elementIsVisible(el), timeout);
  return el;
}

async function saveScreenshot(driver, name) {
  const png = await driver.takeScreenshot();
  const file = path.join(__dirname, '..', 'artifacts', `${Date.now()}_${name}.png`);
  fs.writeFileSync(file, png, 'base64');
  return file;
}

async function stepShot(driver, label) {
  const idx = nextStepIndex();
  const safeLabel = label.replace(/[^\w\-]+/g, '_');
  return saveScreenshot(driver, `${idx}_${safeLabel}`);
}

async function startStoryboard(driver, testTitle, takeInitial = true) {
  resetStepCounter();
  if (takeInitial) {
    await stepShot(driver, `start_${testTitle.replace(/\s+/g, '_')}`);
  }
}

async function endStoryboard(driver, testTitle, takeFinal = true) {
  if (takeFinal) {
    await stepShot(driver, `end_${testTitle.replace(/\s+/g, '_')}`);
  }
}

async function clearLocalStorage(driver) {
  await driver.executeScript('localStorage.clear();');
}

module.exports = { $, saveScreenshot, stepShot, startStoryboard, endStoryboard, clearLocalStorage, By };
