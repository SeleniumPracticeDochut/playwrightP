import {test} from "@playwright/test"
import { asyncWrapProviders } from "node:async_hooks"
test("elementcontrol",async ({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("#name").fill("hello")
    await page.locator("#email").fill("aa@gmail.com")
    await page.locator("#password").fill("bye@hello")
    await page.locator("//button[text()='Register']").click()
    await page.pause(1000)

})
test.only("all",async ({page})=>{

    await page.goto("https://www.flipkart.com/")
    let a=await page.locator("//div[@class='css-175oi2r r-18u37iz']//div[@dir='auto']")
    console.log(await a.allTextContents())
})