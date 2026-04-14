class Login{
        /** @param {import('@playwright/test').Page} page */
    constructor(page){

        this.page = page
        this.emailTf= page.locator("#txtusername")
        this.passwordTf=page.locator("#txtpassword")
        this.loginBtn=page.locator("//button[@type='submit' and text()='Login']")

    }
    async toLogin(email,password){
       await this.emailTf.fill(email)
       await this.passwordTf.fill(password)
       await this.loginBtn.click()
    }
}
export default Login