import { test } from '@playwright/test';
import TokenValidationPage from '../pages/token-validation-page';
import NewPasswordPage from '../pages/new-password';
import ForgotPasswordPage from '../pages/forgot-password-page';

let passwordPage: NewPasswordPage;
let forgotPage: ForgotPasswordPage;

test.beforeEach(async ({ page }) => {
  forgotPage = new ForgotPasswordPage(page);
  await forgotPage.goto();

  passwordPage = new NewPasswordPage(page);
  await passwordPage.goto();
});

test.describe('Validação de token', () => {
  test('Deve validar token inválido', async ({ page }) => {
    const tokenPage = new TokenValidationPage(page);

    // 1️⃣ Recupera senha
    await forgotPage.emailInput.fill('fernandodsvieira@gmail.com');
    await forgotPage.sendButton.click();

    // 2️⃣ Espera o campo do token aparecer
    await tokenPage.expectTokenFieldVisible();

    // 3️⃣ Preenche um token inválido
    await tokenPage.fillToken('123456');
    await tokenPage.clickValidate();

    // 4️⃣ Valida mensagem de erro
    await tokenPage.expectErrorMessageContains('Erro ao validar token!');
  });
});
