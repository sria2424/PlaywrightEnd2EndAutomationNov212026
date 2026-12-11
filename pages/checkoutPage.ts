import {Locator, Page} from "@playwright/test";
import {BasePage} from "./basePage";

export class CheckoutPage extends BasePage {
    private checkoutTitle: Locator;
    private firstNameInput: Locator;
    private lastNameInput: Locator;
    private postalCodeInput: Locator;
    private continueButton: Locator;
    private cancelButton: Locator;
    private finishButton: Locator;
    private successMessage: Locator;
    private backHomeButton: Locator;
    private generatePdfButton: Locator;

    constructor(page: Page) {
        super(page);
        this.checkoutTitle = page.locator('.title');
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.getByText('Continue');
        this.cancelButton = page.getByText('Cancel');
        this.finishButton = page.getByText('Finish');
        this.successMessage = page.locator('.complete-header');
        this.backHomeButton = page.getByText('Back Home');
        this.generatePdfButton = page.getByText('Generate PDF');
    }

    //check checkout page is loaded by checking the title
    async isCheckoutPageLoaded(): Promise<boolean> {
        const txt = await this.checkoutTitle.textContent();
        return txt?.trim() === 'Checkout: Your Information';
    }

    async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    //click the continue button
    async clickContinueButton(): Promise<void> {
        await this.continueButton.click();
    }

    //click the cancel button
    async clickCancelButton(): Promise<void> {
        await this.cancelButton.click();
    }
    //click the finish button
    async clickFinishButton(): Promise<void> {
        await this.finishButton.click();
    }

    //is overview page loaded by checking the title
    async isOverviewPageLoaded(): Promise<boolean> {
        const txt = await this.checkoutTitle.textContent();
        return txt?.trim() === 'Checkout: Overview';
    }

    //is checkout complete page loaded by checking the title
    async isCheckoutCompletePageLoaded(): Promise<boolean> {
        const txt = await this.checkoutTitle.textContent();
        return txt?.trim() === 'Checkout: Complete!';
    }
    
    //is success page loaded by checking the success message
    async isSuccessPageLoaded(): Promise<boolean> {
        const txt = await this.successMessage.textContent();
        return txt?.trim() === 'THANK YOU FOR YOUR ORDER';
    }

    //click the back home button
    async clickBackHomeButton(): Promise<void> {
        await this.backHomeButton.click();
    }

    //click the generate pdf button
    async clickGeneratePdfButton(): Promise<void> {
        await this.generatePdfButton.click();
    }

}