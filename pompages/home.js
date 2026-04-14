// @ts-check
class Homepage{

    /**
     * @param {import('@playwright/test').Page} page
     */
    
    constructor(page){

       

        this.page=page
        this.addOrgLink=page.getByRole('link', { name: 'Create Organization...' })
        this.addConLink=page.getByRole('link', { name: 'Contacts' })
        this.homePageLink=page.locator("//td[@class='tabSelected']")
        this.adminBtn=page.getByRole('img').nth(2)
        this.signoutlink=page.getByRole('link', { name: 'Sign Out' })
    }

    async logOutApp(){

        await this.adminBtn.hover()
        await this.signoutlink.click()


    }
}

export default Homepage