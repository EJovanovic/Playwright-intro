import { expect, Locator, Page } from '@playwright/test'
export class CheckoutPage{
    readonly page:Page
    readonly title: Locator
    readonly firstNameField:Locator
    readonly lastNameField:Locator
    readonly postalCodeField:Locator
    readonly cancelButton:Locator
    readonly continueButton:Locator

    constructor(page:Page){
        this.page=page
        this.title=page.locator('.title')
        this.firstNameField=page.locator('#first-name')
        this.lastNameField=page.locator('#last-name')
        this.postalCodeField=page.locator('#postal-code')
        this.cancelButton=page.locator('#cancel')
        this.continueButton=page.locator('#continue')

    }
    async checkoutForm(){
        await this.firstNameField.fill('Emilija')
        await this.lastNameField.fill('Jovanovic')
       
    }

}