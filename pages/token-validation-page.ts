import { Page, Locator, expect } from '@playwright/test';

export default class TokenValidationPage {
   page: Page;

  // Locators
   tokenInput: Locator;
   validateButton: Locator;
   errorMessage: Locator;
   successMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Campo para inserir o token (ajuste o id ou seletor real)
    this.tokenInput = page.locator('#\\:r1\\:');

    // Botão para validar o token
    this.validateButton = page.locator('button:has-text("Validar Token")');

    // Mensagem de erro (ex: token inválido ou expirado)
    this.errorMessage = page.locator('text=Erro ao validar token!');

  }

  /** Valida que o campo do token está visível */
  async expectTokenFieldVisible() {
    await expect(this.tokenInput).toBeVisible();
  }

  /** Preenche o token */
  async fillToken(token: string) {
    await this.tokenInput.fill(token);
  }

  /** Clica no botão Validar token */
  async clickValidate() {
    await this.validateButton.click();
  }

  /** Valida mensagem de erro contendo determinado texto */
  async expectErrorMessageContains(text: string) {
    await expect(this.errorMessage).toContainText(text);
  }


}