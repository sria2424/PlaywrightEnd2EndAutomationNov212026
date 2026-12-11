import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';
import {CartPage} from '../pages/cartPage';
import {CheckoutPage} from '../pages/checkoutPage';
import {ProductPage} from '../pages/productPage';

type pageFixtures = {
    loginPage: LoginPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    productPage: ProductPage;
};

export const test = base.extend<pageFixtures>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    cartPage: async ({page}, use) => {
        await use(new CartPage(page));
    },
    checkoutPage: async ({page}, use) => {
        await use(new CheckoutPage(page));
    },
    productPage: async ({page}, use) => {
        await use(new ProductPage(page));
    }
});

export {expect} from '@playwright/test';