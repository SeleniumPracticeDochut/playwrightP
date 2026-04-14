import {test} from "@playwright/test"
test("example", async({browser})=>{

    let context= await browser.newContext({permissions:[""]})

})