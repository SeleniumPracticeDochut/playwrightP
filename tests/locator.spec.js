import {test} from "@playwright/test"
import path from "node:path"
test("locators", async ({page})=>{

    await page.goto("http://49.249.28.218:8888/index.php?module=Accounts&action=index")
    await page.locator("[name='user_name']").fill("admin")
    await page.locator("[name='user_password']").fill("admin")
    await page.locator("#submitButton").click()
    let time =new Date().getTime()
        await page.screenshot({path:`screenshot/error-${time}.png`})

        

})