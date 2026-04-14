import {test} from "@playwright/test"
test("standard_DD", async ({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    //await page.locator("#select3").selectOption({value:'India'}) // using value
   // await page.locator("#select3").selectOption({index:2})// using index
    await page.locator("#select3").selectOption({label:'China'})// using label

    await page.waitForTimeout(2000)


})

test.only("custom_DD", async ({page})=>{
    await page.goto("https://www.amazon.in/s?k=mi&crid=264CAKZG3KF3S&sprefix=m%2Caps%2C397&ref=nb_sb_noss_2")
    await page.click("//span[@data-action='a-dropdown-button']")
    await page.locator("//div[@class='a-popover-wrapper']//a").first().waitFor()

    let alloptions= await page.locator("//div[@class='a-popover-wrapper']//a").all()
        await page.click("//span[@data-action='a-dropdown-button']")

    for(let onebyone of alloptions){
    let text= await onebyone.textContent()
    await page.locator(`//div[@class='a-popover-wrapper']//a[text()="${text}"]`).click()
    await page.waitForTimeout(2000)

    }
})

