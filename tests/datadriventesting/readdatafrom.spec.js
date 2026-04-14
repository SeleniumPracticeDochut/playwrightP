import {test} from "@playwright/test"
import fs from "fs"
import { json } from "stream/consumers"
 let datafile=fs.readFileSync("C:/Users/darshi/Desktop/playwrights/testdata/commondata.json")
 let data=JSON.parse(datafile)

 test("read data from json",async()=>{

data.forEach(d => {
    console.log(d.url)
        console.log(d.usn)

        console.log(d.pwd)

    

});    
    
 })