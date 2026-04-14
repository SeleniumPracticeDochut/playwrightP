import {test} from "@playwright/test"
import commondata from "../testdata/endtoendtest1.json"
import Signup from "../pageobjectmodule/signup.page.js"
import Login from "../pageobjectmodule/login.page.js"
import Home from "../pageobjectmodule/home.page.js"
import CreateTicket from "../pageobjectmodule/createticket.page.js"
test("end to end test",async({page})=>{

    let signuppage= new Signup(page)
    let loginpage= new Login(page)
    let homepage= new Home(page)
    let createticketpage= new CreateTicket(page)
    let num = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000

    let url=commondata.url
    let username=commondata.username+num
    let email=commondata.email+num+"@gmail.com"
    let password=commondata.password
    let cpassword=commondata.cpassword
    let contactno=commondata.contact
    let subject=commondata.subject
    let description=commondata.description

     page.on("dialog", async dialog => {
        console.log(dialog.message())
        await dialog.accept()
    })
    
    await page.goto(url)
    await signuppage.toSignup(username,email,password,cpassword,contactno)
    await loginpage.toLogin(email,password)
    await homepage.createticketLink.click()
    await createticketpage.toCreateTicket(subject,description)
    await homepage.viewTicketLink.click()
    await page.screenshot({path:"screenshot/createdsuccess.png"})
    await homepage.toLogout()
})