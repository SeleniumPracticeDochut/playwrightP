import {test} from "@playwright/test"
test("getbymethods", async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login?returnUrl=%2F%3Flogin")
    await page.getByLabel("Emai",{exact:false}).fill("aa@gmail.com")
    await page.getByLabel("Password").fill("aa@gmail.com")
    await page.locator("//button[text()='Log in']").click()
   // await page.screenshot({path:"errors/error.png"})

})

test("getbyplaceholder",async ({page})=>{

    await page.goto("http://49.249.28.218:8091/")
    await page.getByPlaceholder("Enter Your UserName").fill("rmgyantra")
    await page.getByPlaceholder("Enter Your Password").fill("rmgy@9999")
    await page.locator("//button[text()='Sign in']").click()
    let titleis =await page.title()
    console.log(titleis)


})
test("getbytext",async ({page})=>{

    await page.goto("http://49.249.28.218:8091/")
    await page.getByPlaceholder("Enter Your UserName").fill("rmgyantra")
    await page.getByPlaceholder("Enter Your Password").fill("rmgy@9999")
    await page.getByText("Sign in").last().click()
    let titleis =await page.title()
    console.log(titleis)


})
test("getbyrole",async ({page})=>{

    await page.goto("http://49.249.28.218:8091/")
    await page.getByRole("textbox",{name:"username"}).fill("rmgyantra")
    await page.getByRole("textbox",{name:"password"}).fill("rmgy@9999")
    await page.getByRole("button",{name:"Sign in"}).click()
    let titleis =await page.title()
    console.log(titleis)


})
test.only("getbytestid",async ({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("password").fill("hello")
    let titleis =await page.title()
    console.log(titleis)


})