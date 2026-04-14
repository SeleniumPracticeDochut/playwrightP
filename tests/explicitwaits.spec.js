import {test} from "@playwright/test"
test("waitfnavigation",async ({page})=>{
    await page.goto("https://www.flipkart.com/")
    await Promise.all([
     page.waitForNavigation(),
     page.click("//a[@title='Cart']")])
})

test("waitfloadstate",async ({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.click("#nav-cart-count-container")
    await page.waitForLoadState('load',{timeout:2000})
})

test("waitfevent",async ({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("hello")
   let [fileis]= await Promise.all([
     
     page.waitForEvent('download'),
     page.click("//button[text()='Download']")])
    
     console.log(await fileis.path())
})
test.only("waitffunctioncustomwait",async ({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#twotabsearchtextbox").fill("mi mobiles")
    await page.locator("//span[@class='s-heavy' and text()='mi mobile 6']").click()
  
})
