import {test} from "@playwright/test"
import path from "path"

test("attachfile",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#singleFileInput").hover()
    await page.locator("#singleFileInput").setInputFiles("C:/Users/darshi/Desktop/playwrights/tests/resume.txt")
    await page.locator("//button[text()='Upload Single File']").click()
    await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"resume.txt"),path.join(__dirname,"resume.txt")])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await page.waitForTimeout(3000)

})

test.only("downloadfile",async ({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.getByRole('textbox',{name:"Enter text here"}).fill("Hello")
    let [downloadfile]=await Promise.all([
        page.waitForEvent('download'),
     page.getByRole('button',{name:"Download"}).click() 
     
    ])
    let filepath= "C:/Users/darshi/Desktop/playwrights/downloads"
    let filename=downloadfile.suggestedFilename()
    await downloadfile.saveAs(path.join(filepath,filename))
   console.log(await downloadfile.path());
    
    
})