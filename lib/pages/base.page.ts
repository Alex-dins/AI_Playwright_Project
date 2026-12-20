import { type Page, expect } from "@playwright/test";

/**
 * Shared base for page objects. Use Playwright's own locator methods
 * (`page.getByTestId`, `page.getByRole`, ...) in subclasses; don't wrap them here.
 *
 * Subclasses assign their locators in the constructor, after `super(page)`,
 * not in field initializers, so they work whatever `useDefineForClassFields` is.
 */
export class BasePage {
  constructor(readonly page: Page) {}

  async goTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async checkPageUrl(expectedUrl: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(expectedUrl);
  }
}
