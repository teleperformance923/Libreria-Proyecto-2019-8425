
// tests/reserva.test.js
const { strict: assert } = require('assert');
const { buildDriver, BASE_URL } = require('../utils/driver');
const { $, By, clearLocalStorage, startStoryboard, stepShot, endStoryboard } = require('../utils/helpers');

describe('Reservas (Selenium)', function () {
  this.timeout(60000);
  let driver;

  async function registrarYLoguear(email) {
    await (await $(driver, By.css('#regName'))).sendKeys('Tester');
    await (await $(driver, By.css('#regEmail'))).sendKeys(email);
    await (await $(driver, By.css('#regPass'))).sendKeys('Pass123');
    await (await $(driver, By.css('#formRegister button'))).click();

    await (await $(driver, By.css('#loginEmail'))).sendKeys(email);
    await (await $(driver, By.css('#loginPass'))).sendKeys('Pass123');
    await (await $(driver, By.css('#formLogin button'))).click();
  }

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

  it('reservar y cancelar mantiene estados', async function () {
    await startStoryboard(driver, this.test.title);
    await registrarYLoguear('user2@example.com');
    await stepShot(driver, 'logged_in');

    // Reservar
    const reservarBtn = await $(driver, By.xpath("//button[normalize-space()='Reservar']"));
    await reservarBtn.click();
    await stepShot(driver, 'after_reserve_click');

    // Reservado por ti
    await $(driver, By.xpath("//*[contains(., 'Reservado por ti')]"));
    await stepShot(driver, 'reserved_by_me_tag');

    // Mis Reservas
    await (await $(driver, By.css('#tab-mis'))).click();
    await stepShot(driver, 'open_mis_reservas');

    // Cancelar
    const cancelarBtn = await $(driver, By.xpath("//button[normalize-space()='Cancelar']"));
    await cancelarBtn.click();
    await stepShot(driver, 'after_cancel_click');

    // Vacío
    await $(driver, By.xpath("//*[contains(., 'Aún no tienes reservas')]"));
    await stepShot(driver, 'empty_mis_reservas');

    // Volver a catálogo
    await (await $(driver, By.css('#tab-catalogo'))).click();
    await $(driver, By.xpath("//button[normalize-space()='Reservar']"));
    await stepShot(driver, 'catalogo_reservar_visible');
  });

  it('bloquea doble reserva entre usuarios', async function () {
    await startStoryboard(driver, this.test.title);

    // Usuario A reserva
    await registrarYLoguear('userA@example.com');
    await stepShot(driver, 'A_logged_in');
    const reservarBtnA = await $(driver, By.xpath("//button[normalize-space()='Reservar']"));
    await reservarBtnA.click();
    await $(driver, By.xpath("//*[contains(., 'Reservado por ti')]"));
    await stepShot(driver, 'A_reserved_one');

    // logout A
    await (await $(driver, By.css('#btnLogout'))).click();
    await stepShot(driver, 'A_logout');

    // Usuario B intenta reservar el mismo
    await registrarYLoguear('userB@example.com');
    await stepShot(driver, 'B_logged_in');
    const noDisp = await $(driver, By.xpath("//button[normalize-space()='No disponible']"));
    await stepShot(driver, 'B_sees_no_disponible');
    assert.ok(noDisp);
  });

  it('persistencia tras recarga', async function () {
    await startStoryboard(driver, this.test.title);

    await registrarYLoguear('user3@example.com');
    await stepShot(driver, 'logged_in');

    const reservarBtn = await $(driver, By.xpath("//button[normalize-space()='Reservar']"));
    await reservarBtn.click();
    await stepShot(driver, 'reserved');

    await driver.navigate().refresh();
    await stepShot(driver, 'after_refresh');

    const headerEmail = await $(driver, By.css('#userEmail'));
    assert.equal(await headerEmail.getText(), 'user3@example.com');
    await $(driver, By.xpath("//*[contains(., 'Reservado por ti')]"));
    await stepShot(driver, 'reserved_still_present');
  });
});
