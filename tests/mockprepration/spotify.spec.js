import {test} from "@playwright/test"
test("search for singers songs",async({page})=>{

    await page.goto("https://open.spotify.com/")
   await  page.locator("//input[@aria-controls='search-dropdown']").fill("Vijay Prakash")
   //await page.locator("//button[@aria-label='Search' ]").click()
   await page.locator("//div[text()='VIJAY PRAKASH #Kannada']").click()
    //let songs= page.locator("//div[@data-testid='tracklist-row']")
    let songs1= await page.locator("//a[@data-testid='internal-track-link']").allInnerTexts()



    for(let song of songs1){
        console.log(song);
        
    }



})