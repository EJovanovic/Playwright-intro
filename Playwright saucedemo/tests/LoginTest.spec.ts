import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { HomePage } from '../pages/HomePage'

test.describe('Login functionality', () => {
    let loginPage: LoginPage
    let homePage: HomePage

    test.beforeEach('Page set up', async ({ page }) => {
        loginPage = new LoginPage(page)
        homePage= new HomePage(page)
        await loginPage.goToLoginPage()
    })
    


    test('User can log in', async ({ page }) => {
        await loginPage.inputUsername('standard_user')
        await loginPage.inputPassword('secret_sauce')
        await loginPage.clickOnLoginButton()

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    })
    test('Locked out user can not log in',async ({ page }) => {
        await loginPage.inputUsername('locked_out_user')
        await loginPage.inputPassword('secret_sauce')
        await loginPage.clickOnLoginButton()

        await expect(page).toHaveURL('https://www.saucedemo.com/')
        await expect(loginPage.error).toBeVisible
        await expect(loginPage.error).toHaveText('Epic sadface: Sorry, this user has been locked out.')

    })
    test('Problem user can log in',async ({ page }) => {
        await loginPage.inputUsername('problem_user')
        await loginPage.inputPassword('secret_sauce')
        await loginPage.clickOnLoginButton()

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    })
    test('Performance glitch user can log in',async ({ page }) => {
        await loginPage.inputUsername('performance_glitch_user')
        await loginPage.inputPassword('secret_sauce')
        await loginPage.clickOnLoginButton()

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    })
    test('Error user can log in',async ({ page }) => {
        await loginPage.inputUsername('error_user')
        await loginPage.inputPassword('secret_sauce')
        await loginPage.clickOnLoginButton()
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    })
    test('Visual user can log in',async ({ page }) => {
        await loginPage.inputUsername('visual_user')
        await loginPage.inputPassword('secret_sauce')
        await loginPage.clickOnLoginButton()
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    })
    test('User can not log in with both empty fields',async ({ page }) => {
        await loginPage.inputUsername('')
        await loginPage.inputPassword('')
        await loginPage.clickOnLoginButton()
        await expect(page).toHaveURL('https://www.saucedemo.com/')
        await expect(loginPage.error).toHaveText('Epic sadface: Username is required')

    })
    test('User can not log in with invalid username',async ({ page }) => {
        await loginPage.inputUsername('User')
        await loginPage.inputPassword('secret_sauce')
        await loginPage.clickOnLoginButton()
        await expect(page).toHaveURL('https://www.saucedemo.com/')
        await expect(loginPage.error).toHaveText('Epic sadface: Username and password do not match any user in this service')


    })
    test('User can not log in with invalid password',async ({ page }) => {
        await loginPage.inputUsername('secret_sauce')
        await loginPage.inputPassword('password')
        await loginPage.clickOnLoginButton()
        await expect(page).toHaveURL('https://www.saucedemo.com/')
         


    })
    test('User can login with valid credentials and logout',async ({ page }) => {
        await loginPage.inputUsername('standard_user')
        await loginPage.inputPassword('secret_sauce')
        await loginPage.clickOnLoginButton()
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await homePage.logout()
        await expect(page).toHaveURL('https://www.saucedemo.com/')



    })









})

