class CreateTicket{
 /** @param {import('@playwright/test').Page} page */
    constructor(page){
       this.subjectTf=page.locator("#subject")
       this.taskTypeDD=page.locator("//select[@name='tasktype']")
       this.priorityDd=page.locator("//select[@name='priority']")
       this.desTextareaTF=page.locator("//textarea[@name='description']")
       this.sendBtn=page.locator("//input[@name='send']")
    }

    async toCreateTicket(subject,description){

        await this.subjectTf.fill(subject)
        await this.taskTypeDD.selectOption({index:1})
        await this.priorityDd.selectOption({index:1})
        await this.desTextareaTF.fill(description)
        await this.sendBtn.click()

    }
}

export default CreateTicket