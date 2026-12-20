import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./base.page";
import { mainPageLocators } from "../locators/main-page.loc";

export class MainPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchCaption: Locator;
  readonly searchResultCount: Locator;
  readonly searchCompleted: Locator;
  readonly searchReset: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByTestId(mainPageLocators.searchInput);
    this.searchButton = page.getByTestId(mainPageLocators.searchButton);
    this.searchCaption = page.getByTestId(mainPageLocators.searchCaption);
    this.searchResultCount = page.getByTestId(mainPageLocators.searchResultCount);
    this.searchCompleted = page.getByTestId(mainPageLocators.searchCompleted);
    this.searchReset = page.getByTestId(mainPageLocators.searchReset);
    this.productNames = page.getByTestId(mainPageLocators.productName);
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async searchByEnter(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchInput.press("Enter");
  }
}
