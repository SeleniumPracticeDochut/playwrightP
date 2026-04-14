import {test} from "@playwright/test"
test("createorg",async ({page})=>{

    await page.goto("http://49.249.28.218:8888/index.php?module=Accounts&action=index")
    await page.locator("//input[@name='user_name']").fill("admin")
    await page.locator("//input[@name='user_password']").fill("admin")
    await page.locator("#submitButton").click()
    await page.locator("//img[@alt='Create Organization...']").click()
    await page.locator("//input[@name='accountname']").fill("jggyfihttry")
    await page.locator("//textarea[@class='detailedViewTextBox' and @name='ship_street']").fill("jggyfttry")
    await page.locator("(//div[@align='center']/input[@accesskey='S'])[1]").click()
    let a=await page.locator("//span[@class='dvHeaderText']").textContent()
    console.log(a)


})