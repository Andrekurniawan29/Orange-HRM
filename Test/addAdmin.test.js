const {Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const AddAdminPage = require('../Pages/addAdminPage');
const LoginPage = require('../Pages/loginPage');
const DashboardPage = require('../Pages/dashboardPage');
const credentials = require('../Config/credentials');

describe('Admin Page Test dengan POM', function () {
    this.timeout(60000);
    let driver;
    let adminPage;
    let loginPage;
    let dashboardPage;

    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://opensource-demo.orangehrmlive.com');
        loginPage = new LoginPage(driver);
        adminPage = new AddAdminPage(driver);
        dashboardPage = new DashboardPage(driver);
        // Login sebelum mengakses halaman Admin
        await loginPage.login(credentials.validUser.username, credentials.validUser.password);
        // Klik menu Admin
        await dashboardPage.clickAdminMenu();
    });

    afterEach(async function () {
        if (driver) await driver.quit();
    });

    it('Tambah Employee dengan role admin', async function () {
        await adminPage.clickAddButton();
        await adminPage.enterUsername('Test Pertama');
        await adminPage.selectAdminRole();
        await adminPage.enterEmployeeName('Sarjono');
        await adminPage.selectEnabledStatus();
        await adminPage.enterPassword('12345678');
        await adminPage.enterConfirmPassword('12345678');

        const employeeName = await driver.findElement(adminPage.employeeNameInput).getAttribute('value');
        assert.strictEqual(employeeName, 'Sarjono', 'Nama employee harus ada');
        await adminPage.saveEmployee();
    });
});
