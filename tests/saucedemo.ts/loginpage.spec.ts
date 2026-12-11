import {test,expect} from '../../fixtures/appFixtures';

test.describe('Login Page Tests', () => {
    test('should login with valid credentials', {tag: '@smoke'}, async ({loginPage,productPage}) => {
        await loginPage.navigateTo();
        await expect(loginPage.isSwagLabsLogoVisible()).resolves.toBe(true);
        await loginPage.login('STANDARD_USER');
        await expect(productPage.isProductPageLoaded()).resolves.toBe(true);
        //after login logout from application
        await productPage.logout();
    });

    test('should show error message with locked out user', {tag: '@regression'}, async ({loginPage}) => {
        await loginPage.navigateTo();
        await expect(loginPage.isSwagLabsLogoVisible()).resolves.toBe(true);
        await loginPage.login('LOCKED_OUT_USER');
        const errorMessage = await loginPage.getErrorMessage();
        await expect(errorMessage).toBe('Epic sadface: Sorry, this user has been locked out.');
    });

test('should show error message with invalid user', {tag: '@sanity'}, async ({loginPage}) => {
        await loginPage.navigateTo();
        await expect(loginPage.isSwagLabsLogoVisible()).resolves.toBe(true);
        await loginPage.login('INVALID_USER');
        const errorMessage = await loginPage.getErrorMessage();
        await expect(errorMessage).toBe('Epic sadface: Username and password do not match any user in this service');
    });
})

