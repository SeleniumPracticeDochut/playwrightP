import {test} from "@playwright/test"

test("launch facebook",async({page})=>{

    await page.goto("www.facebook.com")

})