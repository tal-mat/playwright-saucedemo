import { test } from "../fixtures/loggerFixture";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";

test("login_success_and_add_single_item_to_cart_should_update_badge", async ({ page, logger }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    try {
        // Navigate to login page
        logger.info("Navigating to login page");
        await loginPage.goto();

        // Login
        logger.info("Logging in as standard_user");
        await loginPage.login("standard_user", "secret_sauce");

        // Verify login success
        logger.info("Verifying login success");
        await loginPage.assertLoginSuccess();
        logger.info("Login successful");

        // Add first product to cart
        logger.info("Adding first product to cart");
        await productsPage.addFirstProductToCart();

        // Verify cart badge = 1
        logger.info("Verifying cart badge = 1");
        await productsPage.assertCartBadge(1);
        logger.info("Cart badge verified successfully");

    } catch (err) {
        logger.error(`Test failed: ${(err as Error).message}`);
        throw err;
    }
});