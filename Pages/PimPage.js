const { By, until } = require('selenium-webdriver');

class pimPage {
    constructor(driver) {
        this.driver = driver;
        
        // element halaman add employee
        this.firsNameInput = By.css("input.orangehrm-firstname");
        this.middleNameInput = By.css("input.orangehrm-middlename");
        this.lastNameInput = By.css("input.orangehrm-lastname");
        this.employeeIdInput = By.xpath("//label[normalize-space(.)='Employee Id']/ancestor::div[contains(@class,'oxd-input-group')]//input");
        this.saveButton = By.xpath("//button[@type='submit' and contains(@class,'oxd-button--secondary')]");
        this.cancelButton = By.xpath("//button[@type='button' and contains(@class,'oxd-button--ghost')]");
        // elemen ke halaman pim
        this.pimMenu = By.xpath("//a[.//span[normalize-space(.)='PIM']]");
        // elemen halaman employee list
        this.addButton = By.xpath("//button[normalize-space(.)='Add']");
    }

    async clickPimMenu() {
        let element = await this.driver.wait(until.elementLocated(this.pimMenu), 10000);
        await element.click();
    }

    async clickAddButton() {
        let button = await this.driver.wait(until.elementLocated(this.addButton), 10000);
        await button.click();
    }
    
    async enterFirstName(firstName) {
        let element = await this.driver.wait(until.elementLocated(this.firsNameInput), 10000);
        await element.clear();
        await element.sendKeys(firstName);
    }

    async enterMiddleName(middleName) {
        let element = await this.driver.wait(until.elementLocated(this.middleNameInput), 10000);
        await element.clear();
        await element.sendKeys(middleName);
    }

    async enterLastName(lastName) {
        let element = await this.driver.wait(until.elementLocated(this.lastNameInput), 10000);
        await element.clear();
        await element.sendKeys(lastName);
    }

    async enterEmployeeId(employeeId) {
        let element = await this.driver.wait(until.elementLocated(this.employeeIdInput), 10000);
        await element.clear();
        await element.sendKeys(employeeId);
    }

    async clickSaveButton() {
        let button = await this.driver.wait(until.elementLocated(this.saveButton), 10000);
        await button.click();
    }

    async clickCancelButton() {
        let button = await this.driver.wait(until.elementLocated(this.cancelButton), 10000);
        await button.click();
    }

    async fillEmployeeForm(firstName, middleName, lastName, employeeId) {
        await this.enterFirstName(firstName);
        await this.enterMiddleName(middleName);
        await this.enterLastName(lastName);
        await this.enterEmployeeId(employeeId);
        await this.clickSaveButton();
    }
}
module.exports = pimPage;