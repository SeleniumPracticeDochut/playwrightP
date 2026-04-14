import {test} from "@playwright/test"
import excel from 'exceljs'
import path from 'path'

test("readdata",async({page})=>{

let wb =new excel.Workbook()

let filepath= path.join(__dirname,"../../testdata/testscriptdata.xlsx")

await wb.xlsx.readFile(filepath)

let sh=  wb.getWorksheet("Sheet1")

for(let i=1; i<=sh.actualRowCount;i++){
    for(let j=1; j<=sh.actualColumnCount;j++){
    let data=  sh.getRow(i).getCell(j).value
console.log(data);
}
}

})

test("read multiple data",async({page})=>{

    let book= new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../testdata/testscriptdata.xlsx"))
    let sheet= book.getWorksheet("Sheet2")

    let alldata=[]

    for(let r=1 ; r<=sheet.actualRowCount;r++){
        let row= sheet.getRow(r)
        let urlis=row.getCell(1).value
        let usnis=row.getCell(2).value
        let pwdis=row.getCell(3).value
        
        alldata.push({url:urlis,usn:usnis,pwd:pwdis})
    
    }

    console.log(alldata);
     
    for(let d of alldata){
    console.log(d.url)
    console.log(d.usn)
    console.log(d.pwd);
    
    }
})

test.only("write data",async({page})=>{

    await page.goto("https://www.amazon.in/ref=nav_logo")
    await page.locator("//input[@role='searchbox']").fill("samsung")

    await page.locator("//div[@class='s-suggestion-container']").first().waitFor()
    let data= await page.locator("//div[@class='s-suggestion-container']").allInnerTexts()
    console.log(data);
    
    let book= new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../testdata/testscriptdata.xlsx"))
    let sheet= book.getWorksheet("Sheet3")

    for(let text of data){
        let indexis= data.indexOf(text)
        sheet.getRow(indexis+1).getCell(1).value=text
    }

    await book.xlsx.writeFile(path.join(__dirname,"../../testdata/testscriptdata.xlsx"))
})