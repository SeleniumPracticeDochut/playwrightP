import {test} from "@playwright/test"
test ("test1",async ({page})=>{
    console.log("test 1");
})
test.skip ("test2",async ({page})=>{
    console.log("test 2");
})
test ("test3",async ({page})=>{
    console.log("test 3");
})