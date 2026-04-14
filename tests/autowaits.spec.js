import {test} from "@playwright/test"
test.only("check",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
await page.locator("//div[@class='flex gap-2 w-4/12' and contains(.,'Net Banking')]//input[@name='Attended' ]").check()
await page.locator("//div[@class='flex gap-2 w-4/12' and contains(.,'Net Banking')]//input[@name='Attended' ]").click({timeout:1000})

})

test("fill",async({page})=>{
page.setDefaultTimeout(3000)
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.locator("#name").fill("darshan")

})