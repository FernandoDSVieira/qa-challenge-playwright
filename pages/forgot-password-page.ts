import { Page, Locator, expect } from '@playwright/test';

export default class ForgotPasswordPage {
   page: Page;

  // Locators
   emailInput: Locator;
   sendButton: Locator;
   successMessage: Locator;
   errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // campo de email para recuperação
    this.emailInput = page.locator('[name="email"]'); 
    // botão enviar
    this.sendButton = page.locator('button:has-text("Solicitar nova senha")');
    // valida texto da proxima pagina
    this.successMessage = page.locator('text=Agora, Digite o token recebido');
    // mensagem de erro se email inválido ou não cadastrado
    this.errorMessage = page.locator('#InputErrorText'); 
  }

  /** Abre a página de recuperar senha */
  async goto() {
    await this.page.goto('https://homolog-convictus-cms.onrender.com/#/esqueci-minha-senha');
  }


  /** Valida mensagem de sucesso */
  async expectSuccessMessage() {
    await expect(this.successMessage).toBeVisible();
  }

  /** Valida mensagem de erro contendo determinado texto */
  async expectErrorMessageContains(text: string) {
    await expect(this.errorMessage).toContainText(text);
  }
}