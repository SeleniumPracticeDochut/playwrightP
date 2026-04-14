import {test} from "@playwright/test"


test.beforeEach("login",({page})=>{


    console.log("login to the app")
})
test.beforeAll("launch browser",({})=>{
        console.log("browser launched")

})
test.afterEach("login",({page})=>{

    console.log("logout from the app")
})
test.afterAll("close browser",({})=>{
        console.log("browser closed")

})

