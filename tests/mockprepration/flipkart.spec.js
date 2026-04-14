import {test} from "@playwright/test"
test("details of mobile",async({browser})=>{

    let context=await browser.newContext()
    let page= await context.newPage()

    await page.goto("https://www.flipkart.com/")
    await page.locator("//form//input[@placeholder='Search for Products, Brands and More']").fill("sparx shoes")
    await page.keyboard.press('Enter')
 let [page2]= await Promise.all([
    page.context().waitForEvent('page'),
    page.locator("//a[@class='atJtCj' and text()='SM 322 | Stylish, Comfortable | Sneakers For Men']").click()

 ])

 await page2.locator("//div[@class='css-g5y9jx']//div[@class='grid-formation grid-column-2']").last().screenshot({path:"./buy.png"})
 await page2.screenshot({path:"./shoes.png"})
 await page.screenshot({path:"./homepage.png"})
 await page.waitForTimeout(3000)
})