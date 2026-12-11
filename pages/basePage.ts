import {Page} from '@playwright/test';

export class BasePage {

    protected Page: Page

constructor(Page: Page) {

    this.Page=Page;

}

async navigateTo(url: string=''): Promise<void> {

    await this.Page.goto(url);
}


}

