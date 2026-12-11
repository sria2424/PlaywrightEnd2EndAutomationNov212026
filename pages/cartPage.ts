import {Locator, Page} from "@playwright/test";
import {BasePage} from "./basePage";

export class CartPage extends BasePage {
    private cartTitle: Locator;
    private cartItems: Locator;
    private checkoutButton: Locator;
    private continueShoppingButton: Locator;
  

    constructor(page: Page) {
        super(page);
        this.cartTitle = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.getByText('Checkout');
        this.continueShoppingButton = page.getByText('Continue Shopping');
       
    }

    //check cart page is loaded by checking the title
    async isCartPageLoaded(): Promise<boolean> {
        const txt = await this.cartTitle.textContent();
        return txt?.trim() === 'Your Cart';
    }

    //check product is in the cart by name
    async isProductInCart(productName: string): Promise<boolean> {
        const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
        return await productLocator.count() > 0;
    }

    //remove a product from the cart by name
    async removeProductFromCartByName(productName: string): Promise<void> {
        const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
        const removeButton = productLocator.getByRole('button', { name: 'Remove' });
        await removeButton.click();
    }

    //get the number of products in the cart
    async getNumberOfProductsInCart(): Promise<number> {
        return await this.cartItems.count();
    }

    //click the checkout button
    async clickCheckoutButton(): Promise<void> {
        await this.checkoutButton.click();
    }

    //click the continue shopping button
    async clickContinueShoppingButton(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    //get the price of a product in the cart by name
    async getProductPriceInCartByName(productName: string): Promise<string> {
        const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
        const priceLocator = productLocator.locator('.inventory_item_price');
        const priceTxt = await priceLocator.textContent();
        return parseFloat(priceTxt?.replace('$', '') || '0').toFixed(2);    
    }

    //get product quantity in cart
    async getProductQuantityInCartByName(productName: string): Promise<number> {
        const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
        const quantityLocator = productLocator.locator('.cart_quantity');
        const quantityTxt = await quantityLocator.textContent();
        return quantityTxt ? parseInt(quantityTxt.trim()) : 0;
    }
}