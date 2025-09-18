import { defineConfig } from "@playwright/test";
import { environment } from "./config/environment";

export default defineConfig({
    use: {
        baseURL: environment.baseUrl,
        headless: true,
        screenshot: "on",
        video: "retain-on-failure",
        trace: "retain-on-failure",
    },
    reporter: [
        ["list"],
        ["html", { outputFolder: "test-artifacts/reports/html-report", open: "never" }],
        ["json", { outputFile: "test-artifacts/reports/json-report/results.json" }]
    ],
    outputDir: "test-artifacts/artifacts",
});
