
// tests/login.test.js
const { strict: assert } = require('assert');
const { buildDriver, BASE_URL } = require('../utils/driver');
const { $, By, clearLocalStorage, startStoryboard, stepShot, endStoryboard } = require('../utils/helpers');

describe('Login (Selenium)', function () {
  this.timeout(60000);
  let driver;

  beforeEach(async function () {
    driver = buildDriver();
    await driver.get(BASE_URL);
    await clearLocalStorage(driver);
    await driver.navigate().refresh();
  });

  afterEach(async function () {
    await endStoryboard(driver, this.currentTest.title, true);
    await driver.quit();
  });

  it('registro y login exitoso', async function () {
    await startStoryboard(driver, this.test.title);
    await stepShot(driver, 'open_home');

    // Registro
    await (await $(driver, By.css('#regName'))).sendKeys('Tester');
    await (await $(driver, By.css('#regEmail'))).sendKeys('user1@example.com');
    await (await $(driver, By.css('#regPass'))).sendKeys('Pass123');
    await stepShot(driver, 'fill_register_form');
    await (await $(driver, By.css('#formRegister button'))).click();
    await stepShot(driver, 'after_register_click');

    // Login
    await (await $(driver, By.css('#loginEmail'))).sendKeys('user1@example.com');
    await (await $(driver, By.css('#loginPass'))).sendKeys('Pass123');
    await stepShot(driver, 'fill_login_form');
    await (await $(driver, By.css('#formLogin button'))).click();
    await stepShot(driver, 'after_login_click');

    // Verificar header
    const userEmail = await $(driver, By.css('#userEmail'));
    await stepShot(driver, 'header_visible');
    const text = await userEmail.getText();
    assert.equal(text, 'user1@example.com');
  });

  it('login fallido muestra mensaje de error', async function () {
    await startStoryboard(driver, this.test.title);

    // Registrar primero
    await (await $(driver, By.css('#regName'))).sendKeys('Tester');
    await (await $(driver, By.css('#regEmail'))).sendKeys('user1@example.com');
    await (await $(driver, By.css('#regPass'))).sendKeys('Pass123');
    await (await $(driver, By.css('#formRegister button'))).click();
    await stepShot(driver, 'after_register');

    // Login con pass mala
    await (await $(driver, By.css('#loginEmail'))).sendKeys('user1@example.com');
    await (await $(driver, By.css('#loginPass'))).sendKeys('Wrong');
    await stepShot(driver, 'fill_wrong_login');
    await (await $(driver, By.css('#formLogin button'))).click();

    const msg = await $(driver, By.css('#loginMsg'));
    await stepShot(driver, 'error_message_visible');
    const text = await msg.getText();
    assert.match(text.toLowerCase(), /credenciales|error/);
  });
});
