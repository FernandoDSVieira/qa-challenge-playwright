import { Page, Locator, expect } from '@playwright/test';

export default class NewPasswordPage {
   page: Page;

  // Locators
   newPasswordInput: Locator;
   confirmPasswordInput: Locator;
   saveButton: Locator;
   errorMessage: Locator;
   successMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Campo nova senha 
    this.newPasswordInput = page.locator('input[name="password"]')

    // Campo confirmação de senha
    this.confirmPasswordInput = page.locator('input[name=passwordConfirmation]');

    // Botão salvar
    this.saveButton = page.locator('button:has-text("Atualizar Senha")');

    // Mensagens de erro (ex: senha inválida, senhas diferentes)
    this.errorMessage = page.locator('#InputErrorText');

    // Mensagem de sucesso
    this.successMessage = page.locator('text=Senha atualizada com sucesso!');
  }


  /** Abre a página de recuperar senha */
  async goto() {
    await this.page.goto('https://homolog-convictus-cms.onrender.com/#/esqueci-minha-senha');
  }

  /** Preenche a nova senha */
  async fillNewPassword(password: string) {
    await this.newPasswordInput.fill(password);
  }

  /** Preenche a confirmação da senha */
  async fillConfirmPassword(password: string) {
    await this.confirmPasswordInput.fill(password);
  }

  /** Clica no botão salvar */
  async clickSave() {
    await this.saveButton.click();
  }

  /** Valida mensagem de erro que contenha determinado texto */
  async expectErrorMessageContains(text: string) {
    await expect(this.errorMessage).toContainText(text);
  }

  /** Valida mensagem de sucesso */
  async expectSuccessMessageVisible() {
    await expect(this.successMessage).toBeVisible();
  }
}