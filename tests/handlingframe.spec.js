import {test} from "@playwright/test"
//using frame locator
test("switchtoframe",async ({browser})=>{
let context= await browser.newContext()
let page= await context.newPage()
await page.goto("https://demoapps.qspiders.com/ui/frames?sublist=0")
let iframe= await page.frameLocator("//iframe[@class='w-full h-96']")
await iframe.locator("#username").fill("hello")
await page.waitForTimeout(3000)
})
// using frame()
test("switchtoframe2",async ({browser})=>{
let context= await browser.newContext()
let page= await context.newPage()
await page.goto("https://ui.vision/demo/webtest/frames/")
let iframe= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
await iframe.locator("//input[@name='mytext1']").fill("hello")
await page.waitForTimeout(3000)

})
//using normal locator and content frame
test("switchtoframe3",async ({browser})=>{
let context= await browser.newContext()
let page= await context.newPage()
await page.goto("https://demoapps.qspiders.com/ui/frames?sublist=0")
let iframe= await page.locator("//iframe[@class='w-full h-96']").contentFrame()
await iframe.locator("#username").fill("hello")
await page.waitForTimeout(3000)
})

//nested frameworks
test.only("switchtoframe4",async ({browser})=>{
let context= await browser.newContext()
let page= await context.newPage()
await page.goto("https://demoapps.qspiders.com/ui/frames/nested?sublist=1&scenario=3")
let iframe1= page.frameLocator("//iframe[@class='w-full h-96']")
let iframe2= iframe1.frameLocator("//div[@class='form_container']//iframe")
await iframe2.locator("#email").fill("hello nested frame")
await page.waitForTimeout(3000)
})