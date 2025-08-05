import{test,expect} from '@playwright/test'

test.describe('Test scenario',()=>{
    
test('Prvi test', async ({ page }) => {
    await page.goto('https://practicetestautomation.com/')
    const pageTitle = await page.locator('.post-title')
    await expect(pageTitle).toBeVisible()
    
})

test.skip('Locators', async ({ page }) => {
    //Po ID
    await page.locator('#username')
    //po klasi
    await page.locator('.post-title')
    // Po tagu
    await page.locator('div')
    // Po textu
    await page.locator('text=Neki tekst')
    // Po vidljivosti elementa
    await page.locator('.submit-button:visible')
    // Po kombinaciji
    await page.locator('#nekiID .nekaKlasa')
})


test('Go to login page',async ({ page }) => {
    await page.goto('https://practicetestautomation.com/')
    await page.click('text=Practice')
    await page.click('text=Test Login Page')




})
test('User can log in',async ({ page }) => {
    await page.goto('https://practicetestautomation.com/')
    await page.click('text=Practice')
    await page.click('text=Test Login Page')
    await page.fill('#username', 'student')
    await page.fill('#password', 'Password123')
    await page.click('#submit')


    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')
    await expect(page).toHaveTitle('Logged In Successfully | Practice Test Automation')
    const title = await page.locator('.post-title')
    await expect(title).toContainText('Logged In Successfully')
    const logOutButton = await page.locator('text=Log out')
    await expect(logOutButton).toBeVisible()
    const submitButton = await page.locator('#submit')
    await expect(page.locator('#submit')).not.toBeVisible()
    const message = await page.locator('.has-text-align-center')
    await expect(message).toHaveText('Congratulations student. You successfully logged in!')

})

    //======================

    test('User can not log in with invalid username and valid password ',async ({ page }) => {
    await page.goto('https://practicetestautomation.com/')
    await page.click('text=Practice')
    await page.click('text=Test Login Page')
    await page.fill('#username', 'User')
    await page.fill('#password', 'Password123')
    await page.click('#submit')
    const error= await page.locator('#error')
    await expect(error).toBeVisible
    await expect(error).toHaveText('Your username is invalid!')
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')
    })

    test('User can not log in with valid username and invalid password ',async ({ page }) => {
    await page.goto('https://practicetestautomation.com/')
    await page.click('text=Practice')
    await page.click('text=Test Login Page')
    await page.fill('#username', 'student')
    await page.fill('#password', 'password12')
    await page.click('#submit')
    const error= await page.locator('#error')
    await expect(error).toBeVisible
    await expect(error).toHaveText('Your password is invalid!')
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')

    })

    test('User can not log in with invalid username and invalid password ',async ({ page }) => {
    await page.goto('https://practicetestautomation.com/')
    await page.click('text=Practice')
    await page.click('text=Test Login Page')
    await page.fill('#username', 'User')
    await page.fill('#password', 'User123')
    await page.click('#submit')
    const error= await page.locator('#error')
    await expect(error).toBeVisible
    await expect(error).toHaveText('Your username is invalid!')
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')


    })
    
    test('User can not log in with empty username and password fields ',async ({ page }) => {

    await page.goto('https://practicetestautomation.com/')
    await page.click('text=Practice')
    await page.click('text=Test Login Page')
    await page.fill('#username', '')
    await page.fill('#password', '')
    await page.click('#submit')
    const error= await page.locator('#error')
    await expect(error).toBeVisible
    await expect(error).toHaveText('Your username is invalid!')
    const logOutButton = await page.locator('text=Log out')
    await expect(logOutButton).toBeHidden
   



    



    })

   



})





