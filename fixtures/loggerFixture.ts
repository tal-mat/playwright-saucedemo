import { test as baseTest, expect } from "@playwright/test";
import { createLogger } from "../utils/logger";

// Extend base test to automatically provide a per-test logger with a timestamped file and console output
export const test = baseTest.extend<{
    logger: ReturnType<typeof createLogger>;
}>({
    logger: async ({}, use, testInfo) => {
        const logger = createLogger(testInfo.title);
        await use(logger);
    },
});

export { expect };