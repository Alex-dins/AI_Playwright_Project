import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class MyAccountPage extends BasePage {
  readonly myAccountHeading: Locator;
  readonly profileNameHeading: Locator;
  readonly navFavourites: Locator;
  readonly navOrders: Locator;
  readonly navProfile: Locator;
  readonly invoicesLink: Locator;

  constructor(page: Page) {
    super(page);
    this.myAccountHeading = page.getByRole("heading", { name: "My account" });
    // TODO (PROGRESS.md): move these to lib/locators/my-account-page.loc.ts and use getByTestId
    this.profileNameHeading = page.locator('[data-test="page-title"]');
    this.navFavourites = page.locator('[data-test="nav-favourites"]');
    this.navOrders = page.locator('[data-test="nav-orders"]');
    this.navProfile = page.locator('[data-test="nav-menu"]');
    this.invoicesLink = page.locator('[data-test="nav-invoices"]');
  }
}
