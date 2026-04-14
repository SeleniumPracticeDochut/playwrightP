import {test} from "@playwright/test"
test("basic_mouse_actions", async({page})=>{
    //click
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    await page.locator("#btn").click()
    await page.waitForTimeout(2000)
})
test("right_click", async({page})=>{
    //click
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    await page.locator("#btn_a").click({button:"right"})
    await page.waitForTimeout(2000)
})
test("double_click", async({page})=>{
    //dbclick
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    await page.locator("#btn_a").dblclick()
    // await page.locator("#btn_a").click({clickCount:2})

    await page.waitForTimeout(2000)
})

test.only("click_and_hold", async({page})=>{
    
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
    await page.locator("#circle").hover()//mouse hover to particular method
    await page.mouse.down()
    await page.waitForTimeout(3000)
    await page.mouse.up()
        await page.waitForTimeout(3000)


})