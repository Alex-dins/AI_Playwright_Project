import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./base.page";
import { componentsLocators } from "../locators/components.loc";

export class Components extends BasePage {
  readonly navHome: Locator;
  readonly navMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.navHome = page.getByTestId(componentsLocators.navHome);
    this.navMenu = page.getByTestId(componentsLocators.navMenu);
  }
}
