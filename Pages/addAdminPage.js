const { By, until } = require ('selenium-webdriver');

class addAdminPage {
    constructor(driver) {
    this.driver = driver;

    this.addButton = By.xpath("//button[@class='oxd-button oxd-button--medium oxd-button--secondary']");
    this.usernameInput = By.xpath("//label[normalize-space()='Username']/ancestor::div[contains(@class,'oxd-input-group')]//input");
    this.selectUserRole = By.xpath("//label[normalize-space()='User Role']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(@class,'oxd-select-text')]");
    this.adminRoleOption = By.xpath("//div[@role='listbox']//span[text()='Admin']");
    this.essRoleOption = By.xpath("//div[@role='listbox']//span[text()='ESS']");
    this.employeeNameInput = By.xpath("//input[@placeholder='Type for hints...']");
    this.selectStatus = By.xpath("//label[normalize-space()='Status']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(@class,'oxd-select-text')]");
    this.enableStatusOption = By.xpath("//div[@role='listbox']//span[text()='Enabled']");
    this.disableStatusOption = By.xpath("//div[@role='listbox']//span[text()='Disabled']");
    this.resetButton = By.xpath("//button[@type='reset']");
    this.searchButton = By.xpath("//button[@type='submit']");
    this.cancelButton = By.xpath("//button[@type='button' and contains(@class,'oxd-button--ghost')]");
    this.saveButton = By.xpath("//button[@type='submit' and contains(@class,'oxd-button--secondary')]");
    this.passwordInput = By.xpath("//label[normalize-space()='Password']/ancestor::div[contains(@class,'oxd-input-group')]//input");
    this.passwordInputConfirm = By.xpath("//label[normalize-space()='Confirm Password']/ancestor::div[contains(@class,'oxd-input-group')]//input");
    }


    async clickAddButton() {
        let button = await this.driver.wait(until.elementLocated(this.addButton), 10000);
        await button.click();
    }

    async enterUsername(username) {
        let element = await this.driver.wait(until.elementLocated(this.usernameInput), 10000);
        await element.clear();
        await element.sendKeys(username);
    }

    async selectAdminRole() {
        let select = await this.driver.wait(until.elementLocated(this.selectUserRole), 10000);
        await select.click();
        let option = await this.driver.wait(until.elementLocated(this.adminRoleOption), 10000);
        await option.click();
    }

    async selectEssRole() {
        let select = await this.driver.wait(until.elementLocated(this.selectUserRole), 10000);
        await select.click();
        let option = await this.driver.wait(until.elementLocated(this.essRoleOption), 10000);
        await option.click();
    }

    async enterEmployeeName(employeeName) {
        let element = await this.driver.wait(until.elementLocated(this.employeeNameInput), 10000);
        await element.clear();
        await element.sendKeys(employeeName);
    }

    async selectEnabledStatus() {
        let select = await this.driver.wait(until.elementLocated(this.selectStatus), 10000);
        await select.click();
        let option = await this.driver.wait(until.elementLocated(this.enableStatusOption), 10000);
        await option.click();
    }

    async selectDisabledStatus() {
        let select = await this.driver.wait(until.elementLocated(this.selectStatus), 10000);
        await select.click();
        let option = await this.driver.wait(until.elementLocated(this.disableStatusOption), 10000);
        await option.click();
    }

    async enterPassword(password) {
        let element = await this.driver.wait(until.elementLocated(this.passwordInput), 10000);
        await element.clear();
        await element.sendKeys(password);
    }

    async enterConfirmPassword(password) {
        let element = await this.driver.wait(until.elementLocated(this.passwordInputConfirm), 10000);
        await element.clear();
        await element.sendKeys(password);
    }

    async saveEmployee() {
        let button = await this.driver.wait(until.elementLocated(this.saveButton), 10000);
        await button.click();
    }
    
    async clickResetButton() {
        let button = await this.driver.wait(until.elementLocated(this.resetButton), 10000);
        await button.click();
    }

    async clickSearchButton() {
        let button = await this.driver.wait(until.elementLocated(this.searchButton), 10000);
        await button.click();
    }

}
module.exports = addAdminPage;