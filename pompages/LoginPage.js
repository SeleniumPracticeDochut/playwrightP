class LoginPage{
    constructor(page){
        this.page=page
        this.usn=page.locator('input[name="user_name"]')
        this.pwd=page.locator('input[name="user_password"]')
        this.submit=page.getByRole('button', { name: 'Login' })
    }
    async loginToApp(){
      await  this.page.goto("http://49.249.28.218:8888/index.php?module=Accounts&action=index")
      await this.usn.fill("admin")
      await this.pwd.fill("admin")
      await this.submit.click()
      await this.page.waitForTimeout(2000)

    }
}

export default LoginPage