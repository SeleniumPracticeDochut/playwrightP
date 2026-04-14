import {test} from "@playwright/test"
test("select may 12",async({page})=>{

    await page.goto("http://49.249.28.218:8888/index.php?module=Accounts&action=index")
    await page.locator("//input[@name='user_name']").fill("admin")
    await page.locator("//input[@name='user_password']").fill("admin")
    await page.locator("#submitButton").click()

    await page.getByTitle("Open Calendar",{exact:false}).click()

    while(true){

        let month= await page.locator("//a/b").innerText()

        if( month.includes("May 2027")){

        break;

        }

    await page.locator("//a/img[contains(@src,'right')]").click()
        
    }

    await page.locator("//td/a[text()='12']").click()

    await page.waitForTimeout(5000)

})