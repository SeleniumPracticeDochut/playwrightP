import {test} from "@playwright/test"
test("use of allinnertext",async({page})=>{

    await page.goto("http://49.249.28.218:8081/TestServer/Build/Loan_Management_System/login.php")

    await page.locator("#username").fill("admin")
    await page.locator("#password").fill("admin123")
    await page.locator("//button[text()='Login']").click()

    await page.locator("//a[@class='nav-item nav-loans']").click()
    let ref= await page.locator("//p[text()='Reference :']/b").allTextContents()

    let exp="71895667"
    for(let num of ref){
        if(num==exp){
            await page.locator("//tr[@role='row' and contains(.,'"+num+"')]/descendant::button[@class='btn btn-outline-primary btn-sm edit_loan']").click()
            await page.waitForTimeout(5000)
            break;

        }
    }
})