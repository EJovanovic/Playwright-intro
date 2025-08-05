import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { HomePage } from '../pages/HomePage'

test.describe('Homepage test', () => {
    let loginPage: LoginPage
    let homePage: HomePage

    test.beforeEach('Page set up', async ({ page }) => {
        loginPage = new LoginPage(page)
        homePage=new HomePage(page)
        await loginPage.goToLoginPage()
        loginPage.loginAsStandarUser()
    })

    
    test('User can choose About option from burger menu',async ({ page }) => {
        await homePage.clickOnAboutOption()
        await expect(page).toHaveURL('https://saucelabs.com/')
      

})

})
