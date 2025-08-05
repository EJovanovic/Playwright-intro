import{test,expect} from '@playwright/test'
test.describe('Test scenario',()=>{

    test.only('Registration form',async ({ page }) => {
        await page.goto('https://demoqa.com/automation-practice-form')
        const pageTitle= await page.locator('.text-center')
        await expect(pageTitle).toBeVisible
        await page.fill('#firstName','Emilija')
        await page.fill('#lastName','Jovanovic')
        await page.fill('#userEmail','emilijajovanovic25@gmail.com')
        await page.click('text=Female')
        await page.fill('#userNumber','065895629')
        await page.click('#dateOfBirthInput')
        await page.selectOption('.react-datepicker__month-select','May')
        await page.selectOption('.react-datepicker__year-select','1998')
        
        
        
       
        await page.click('text=Music')
        await page.fill('#currentAddress','Brace Kovac')
        await page.getByText('')
        
        await page.click('#submit')
       
       
    
   

       

       





    })




})