import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./base.page";
import { UserDomain } from "../interfaces/user-register.interface";
import { authPageLocators } from "../locators/auth-page.loc";
import { UserLogin } from "../types/types";

export class AuthPage extends BasePage {
  // Inputs and Buttons
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dobInput: Locator;
  readonly houseNumberInput: Locator;
  readonly streetInput: Locator;
  readonly postalCodeInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly countrySelect: Locator;
  readonly phoneInput: Locator;
  readonly registerButton: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  // Messages
  readonly invalidEmailOrPasswordMessage: Locator;
  readonly emailIsRequiredMessage: Locator;
  readonly passwordIsRequiredMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId(authPageLocators.firstNameInput);
    this.lastNameInput = page.getByTestId(authPageLocators.lastNameInput);
    this.dobInput = page.getByTestId(authPageLocators.dobInput);
    this.houseNumberInput = page.getByTestId(authPageLocators.houseNumberInput);
    this.streetInput = page.getByTestId(authPageLocators.streetInput);
    this.postalCodeInput = page.getByTestId(authPageLocators.postalCodeInput);
    this.cityInput = page.getByTestId(authPageLocators.cityInput);
    this.stateInput = page.getByTestId(authPageLocators.stateInput);
    this.countrySelect = page.getByTestId(authPageLocators.countrySelect);
    this.phoneInput = page.getByTestId(authPageLocators.phoneInput);
    this.registerButton = page.getByTestId(authPageLocators.registerButton);
    this.emailInput = page.getByTestId(authPageLocators.emailInput);
    this.passwordInput = page.getByTestId(authPageLocators.passwordInput);
    this.loginButton = page.getByRole("button", {
      name: authPageLocators.loginButton,
    });
    this.invalidEmailOrPasswordMessage = page.getByTestId(
      authPageLocators.invalidEmailOrPasswordMessage,
    );
    this.emailIsRequiredMessage = page.getByTestId(
      authPageLocators.emailIsRequiredMessage,
    );
    this.passwordIsRequiredMessage = page.getByTestId(
      authPageLocators.passwordIsRequiredMessage,
    );
  }

  /** A validation or error message shown on the login/registration forms. */
  validationMessage(text: string | RegExp): Locator {
    return this.page.getByText(text);
  }

  async fillRegistrationForm(
    userData: Partial<UserDomain>,
    options?: { skipFields?: string[] },
  ): Promise<void> {
    const fieldMap: Record<keyof UserDomain, () => Promise<void>> = {
      firstName: () => this.firstNameInput.fill(userData.firstName!),
      lastName: () => this.lastNameInput.fill(userData.lastName!),
      dateOfBirth: () => this.dobInput.fill(userData.dateOfBirth!),
      houseNumber: () => this.houseNumberInput.fill(userData.houseNumber!),
      street: () => this.streetInput.fill(userData.street!),
      postalCode: () => this.postalCodeInput.fill(userData.postalCode!),
      city: () => this.cityInput.fill(userData.city!),
      state: () => this.stateInput.fill(userData.state!),
      country: async () => {
        await this.countrySelect.selectOption(userData.country!);
      },
      phone: () => this.phoneInput.fill(userData.phone!),
      email: () => this.emailInput.fill(userData.email!),
      password: () => this.passwordInput.fill(userData.password!),
    };

    const skipFields = options?.skipFields || [];

    for (const [field, fillAction] of Object.entries(fieldMap)) {
      if (
        !skipFields.includes(field) &&
        userData[field as keyof UserDomain] !== undefined
      ) {
        await fillAction();
      }
    }
  }

  async login(userData: UserLogin): Promise<void> {
    await this.fillEmail(userData.email);
    await this.fillPassword(userData.password);
    await this.clickLoginButton();
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  async clickRegisterButton(): Promise<void> {
    await this.registerButton.click();
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async selectCountry(countryCode: string): Promise<void> {
    await this.countrySelect.selectOption(countryCode);
  }

  async fillDob(dob: string): Promise<void> {
    await this.dobInput.fill(dob);
  }
}
