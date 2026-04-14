import {test} from "@playwright/test"
test("creatingmwt",async({browser})=>{
    let context=await browser.newContext()
    let page1= await context.newPage()
    let page2= await context.newPage()
    await page1.goto("https://www.flipkart.com/")
     await page2.goto("https://www.amazon.in/")
     await page2.close()
     await page1.close()

}) 
test.only("handlingmt",async({browser})=>{
    let context=await browser.newContext()
    let page1= await context.newPage()
    await page1.goto("https://www.amazon.in/s?k=mi&crid=21RZRT76BZ95V&sprefix=%2Caps%2C445&ref=nb_sb_ss_recent_1_0_recent")
     let page1url= page1.url()
     console.log(page1url);
     
    let [page2]= await Promise.all([
        page1.waitForEvent('popup'),
        page1.click("(//div[@data-cy='title-recipe'])[1]")])
        let page2url= page2.url()
     console.log(page2url);

    await page1.waitForTimeout(2000)
    


})