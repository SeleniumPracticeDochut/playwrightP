import {test} from "@playwright/test"
test("create employee",async({browser})=>{

    let context= await browser.newContext()
    let page1= await context.newPage()

   await page1.goto("http://49.249.28.218:8091/")

   await page1.locator("#username").fill("rmgyantra")
   await page1.locator("#inputPassword").fill("rmgy@9999")

   page1.once('dialog', async (event)=>{
    console.log(dialog.message());
    await dialog.accept()

   })
   await page1.locator("//button[@type='submit']").click()

   await page1.waitForTimeout(2000)
   await page1.locator("//a[text()='Employees']").click()
   await page1.waitForTimeout(2000)

})