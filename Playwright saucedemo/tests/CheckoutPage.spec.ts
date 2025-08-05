import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { HomePage } from '../pages/HomePage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { CartPage } from '../pages/CartPage'

test.describe('Homepage test', () => {
    let loginPage: LoginPage
    let homePage: HomePage
    let checkoutPage:CheckoutPage
    let cartPage:CartPage

 test.beforeEach('Page set up', async ({ page }) => {
        loginPage = new LoginPage(page)
        homePage=new HomePage(page)
        checkoutPage=new CheckoutPage(page)
        cartPage=new CartPage(page)
        await loginPage.goToLoginPage()
        loginPage.loginAsStandarUser()

    })
    test.only('User can fill in checkout form',async ({ page }) => {
        cartPage.clickOnCartButton()
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
        checkoutPage.checkoutForm()

        


    })
})