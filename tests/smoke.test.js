
// tests/smoke.test.js
const { buildDriver, BASE_URL } = require('../utils/driver');
const { saveScreenshot } = require('../utils/helpers');

describe('SMOKE - Captura siempre', function () {
  this.timeout(30000);
  let driver;

  beforeEach(async () => { driver = buildDriver(); });
  afterEach(async () => { await driver.quit(); });

  it('abre la app y guarda captura', async () => {
    await driver.get(BASE_URL);
    await saveScreenshot(driver, 'smoke_homepage');
  });
});
