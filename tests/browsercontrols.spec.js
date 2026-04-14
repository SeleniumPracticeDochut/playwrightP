import {chromium, firefox, test, webkit} from "@playwright/test"
test("bcotrol", async ({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()

    await page.goto("https://www.flipkart.com/")
    //await page.setViewportSize({width:500, height:1000})
    const size= await page.viewportSize()
    console.log(size);

    const titleofpage= await page.title()
    console.log(titleofpage);

    const url= page.url()
    console.log(url);

    const cookies=await context.cookies()
    console.log(cookies);
        await browser.close()



})

test("instance", async ()=>{
    let browser= await chromium.launch()
    let context= await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.flipkart.com/")
    let time =new Date().getTime()
        await page.screenshot({path:`screenshot/error-${time}.png`})

})