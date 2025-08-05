import { expect, Locator, Page } from '@playwright/test'
export class HomePage{

    readonly page:Page
    readonly burgerMenu:Locator
    readonly logoutButton:Locator
    readonly aboutOption: Locator


    constructor(page:Page){
        this.page=page
        this.burgerMenu=page.locator('#react-burger-menu-btn')
        this.logoutButton=page.locator('#logout_sidebar_link')
        this.aboutOption=page.locator('#about_sidebar_link')

    }
     async goToHomePage() {
        await this.page.goto('https://www.saucedemo.com/inventory.html')
     }
    async clickOnBurgerMenu(){
        await this.burgerMenu.click()

    }
    async clickOnLogoutButton(){
       await this.logoutButton.click()
    }
    
    async clickOnAboutOption(){
        await this.clickOnBurgerMenu()
        await this.page.waitForSelector('#about_sidebar_link',{state:'visible'})
        await this.aboutOption.click()
    }

    async logout(){
        await this.clickOnBurgerMenu()
        await this.page.waitForSelector('#logout_sidebar_link',{state:'visible'})
        await this.clickOnLogoutButton()
        
    }

    


}