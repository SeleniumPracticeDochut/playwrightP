import {test} from "@playwright/test"
import LoginPage from "../pompages/LoginPage"
import Homepage from "../pompages/home"
import path from "node:path"

test("login test",async({page})=>{

    let loginp= new LoginPage(page)
    let homep= new Homepage(page)
    await loginp.loginToApp()
    await homep.logOutApp()
    await page.waitForTimeout(5000)
})