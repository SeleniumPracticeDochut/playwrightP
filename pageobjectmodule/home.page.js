class Home{
     /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.createticketLink= page.locator("//a[contains(.,'Create Ticket')]")
        this.viewTicketLink=page.locator("//li/a[contains(.,'View Ticket')]")
        this.userBtn=page.locator("#user-options")
        this.logOutBtn=page.locator("//a[contains(.,'Log Out')]")
    }

    async toLogout(){
        await this.userBtn.click()
        await this.logOutBtn.click()

    }

}

export default Home