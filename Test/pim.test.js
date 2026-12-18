const {Builder} = require('selenium-webdriver');
const assert = require('assert');
const PimPage = require('../Pages/PimPage');
const LoginPage = require('../Pages/LoginPage');
const credentials = require('../Config/credentials');

describe('pim page test dengan POM', function () {
    this.timeout(60000);
    let driver;
    let pimPage;

    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        pimPage = new PimPage(driver);
        loginPage = new LoginPage(driver);

        await loginPage.login(credentials.validUser.username, credentials.validUser.password);
        await pimPage.clickPimMenu();
        await pimPage.clickAddButton();
    });

    afterEach(async function () {
        if (driver) await driver.quit();
    });

    it('Tambah Karyawan baru', async function () {
        await pimPage.fillEmployeeForm('Johnathan','Christian', 'Sujono', '55102');
        await driver.sleep(3000);
    })
})