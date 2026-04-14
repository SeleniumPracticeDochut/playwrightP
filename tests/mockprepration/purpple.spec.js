import {test} from "@playwright/test"
test("purpple",async({page})=>{

    await page.goto("https://www.purplle.com/?srsltid=AfmBOopjTRe7r6HcdGaKE6bmbzSLAiNs5Zd-VQDtbZ2lMSjAgaeUC9GB%22")
    let category= page.locator("//div[@class='item' and contains(.,'SHOP CATEGORIES')]")
    await category.hover()
    let brands = await page.locator("//div[@class='submenu']/a").all()

    let count= await brands.count()

    console.log(count);
    
    for(let i=0; i<count; i++){

        await category.hover()
        let brand = brands.nth(i)
        await brand.hover()

        console.log(await brand.textContent());
        

        // await page.locator("//div[@class='item-box']//a").first().waitFor()
        // let products= await page.locator("//div[@class='item-box']//a").allTextContents()
        // console.log(products);

    }
    

})