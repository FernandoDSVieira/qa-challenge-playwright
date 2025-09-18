import { test } from '@playwright/test';
import ForgotPasswordPage from '../pages/forgot-password-page';

test.describe('Recuperar Senha', () => {
  let forgotPage: ForgotPasswordPage;

  test.beforeEach(async ({ page }) => {
    forgotPage = new ForgotPasswordPage(page);
    await forgotPage.goto();
  });

  test('Deve enviar link de recuperação para email válido', async () => {
    await forgotPage.emailInput.fill('fernandodsvieira@gmail.com');
    await forgotPage.sendButton.click()
    await forgotPage.expectSuccessMessage
  });

  test('Deve exibir erro para email inválido', async () => {
    await forgotPage.emailInput.fill('fer');
    await forgotPage.emailInput.blur()
    await forgotPage.sendButton.click()
    await forgotPage.expectErrorMessageContains('Digite um email válido');
  });
});