import { Page, expect } from "@playwright/test";

export class ProductsPage {
    constructor(private page: Page) {}

    // Verify that we are on the Products page by URL and title
    async assertOnProductsPage() {
        await expect(this.page).toHaveURL(/.*inventory.html/);
        await expect(this.page.locator(".title")).toHaveText("Products");
    }

    // Add a specific product to the cart by its identifier
    async addProductToCart(productName: string) {
        await this.page.click(`button[data-test='add-to-cart-${productName}']`);
    }

    // Add the first product displayed on the page to the cart
    async addFirstProductToCart() {
        await this.page.click("button.btn_inventory");
    }

    // Remove a product from the cart by its identifier
    async removeProductFromCart(productName: string) {
        await this.page.click(`button[data-test='remove-${productName}']`);
    }

    // Assert that the cart badge shows the expected count (by verify badge disappears when empty)
    async assertCartBadge(count: number) {
        const badge = this.page.locator(".shopping_cart_badge");
        if (count === 0) {
            await expect(badge).toHaveCount(0);
        } else {
            await expect(badge).toHaveText(String(count));
        }
    }

    // Open the shopping cart page
    async openCart() {
        await this.page.click(".shopping_cart_link");
    }

    // Log out the current user via the sidebar menu
    async logout() {
        await this.page.click("#react-burger-menu-btn");
        await this.page.click("#logout_sidebar_link");
    }
}