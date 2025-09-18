import { Page, expect } from "@playwright/test";
import { environment } from "../config/environment";

export class LoginPage {
    constructor(private page: Page) {}

    // Navigate to the login page
    async goto() {
        await this.page.goto("/");
    }

    // Perform login with provided credentials
    async login(username: string, password: string) {
        await this.page.fill("#user-name", username);
        await this.page.fill("#password", password);
        await this.page.click("#login-button");
    }

    // Login using standard_user credentials from ENV
    async loginAsStandardUser() {
        await this.login(environment.userName, environment.userPassword);
    }

    // Verify login was successful and Products page is displayed
    async assertLoginSuccess() {
        const expectedUrl = `${environment.baseUrl}/inventory.html`;
        await expect(this.page).toHaveURL(expectedUrl);
        await expect(this.page.locator(".title")).toHaveText("Products");
    }

    // Verify login failed by checking error message visibility
    async assertLoginFailed() {
        await expect(this.page.locator("[data-test='error']")).toBeVisible();
    }
}