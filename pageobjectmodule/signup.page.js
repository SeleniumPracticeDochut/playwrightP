class Signup{
    /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page=page
        this.nameTf= page.locator("#name")
        this.emailidTf=page.locator("#email")
        this.passwordTf=page.locator("#password")
        this.rePasswordTf=page.locator("#cpassword")
        this.ContactNoTf=page.locator("#txtpassword")
        this.maleGenderRadioBtn=page.locator("//input[@value='m']")
        this.femaleGenderRadioBtn=page.locator("//input[@value='f']")
        this.submitBtn=page.locator("//input[@value='Submit']")
    }
    async toSignup(username,email,password,cpassword,conatctno){
       await this.nameTf.fill(username)
       await this.emailidTf.fill(email)
       await this.passwordTf.fill(password)
       await this.rePasswordTf.fill(cpassword)
       await this.ContactNoTf.fill(conatctno)
       await this.maleGenderRadioBtn.click()
       await this.submitBtn.click()

    }
}

export default Signup