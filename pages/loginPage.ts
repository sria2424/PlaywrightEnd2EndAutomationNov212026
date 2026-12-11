import {Locator,Page} from "@playwright/test";
import {BasePage} from "./basepage";
import { getCredentials } from "../utils/auth"; // to import the usertype value

export class LoginPage extends BasePage {

    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private errorMessage: Locator;
    private swaglabsLogo: Locator;

    constructor(page: Page) {

        super(page);
        //this.usernameInput= page.locator('#username'); --only one locator to identify an element
        this.usernameInput=page.getByPlaceholder('Username');

        this.passwordInput=page.locator('#password');

        //this.loginButton=page.Locator('LoginButton'); --only one locator to use to identify an element
        this.loginButton=page.getByRole('button', {name: 'Login'});

        this.errorMessage=page.locator('[data-test="error"]'); // only one locator to use to identify an element
       // this.errorMessage=page.getByRole('heading',{level:3})

        //this.swaglabsLogo=page.locator('.Login_Logo'); ---only one locator to use to identify an element
        this.swaglabsLogo=page.getByText('Swag Labs')
    }

    async login(userType: string): Promise<void>{

        const credentials=getCredentials(userType);
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        await this.loginButton.click();

    }

    async getErrorMessage(): Promise<string> {

        return await this.errorMessage.textContent() || '';
        
    }

    async isSwagLabsLogoVisible(): Promise<boolean>{

        return await this.swaglabsLogo.isVisible();
    }


}

