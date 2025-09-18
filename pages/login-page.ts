import { Page, Locator, expect } from '@playwright/test';

export default class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly inputErrors: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('#\\:r0\\:');      // email
    this.passwordInput = page.locator('#\\:r1\\:');   // senha
    this.loginButton = page.locator('#LoginButton');
    this.inputErrors = page.locator('#InputErrorText'); // todos os erros com mesmo id
  }

  /** Abre a página de login */
  async goto() {
    await this.page.goto('https://homolog-convictus-cms.onrender.com/');
  }

  /** Preenche e-mail e senha e clica no botão */
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Valida que o usuário está na URL correta após login */
  async expectLoggedIn() {
    await expect(this.page).toHaveURL('https://homolog-convictus-cms.onrender.com/');
  }

  /** Valida a mensagem de erro de um campo pelo índice */
  async expectInputErrorByIndex(index: number, message: string) {
    await expect(this.inputErrors.nth(index)).toHaveText(message);
  }

  /** Valida a primeira mensagem de erro (antigo expectInputError) */
  async expectInputError(message: string) {
    await expect(this.inputErrors.first()).toHaveText(message);
  }
}
