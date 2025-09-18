import { test } from '@playwright/test';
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

test('Alterar senha com sucesso', async ({ page }) => {
  // 1️⃣ Recupera senha
  await forgotPage.emailInput.fill('fernandodsvieira@gmail.com');
  await forgotPage.sendButton.click();

  // 2️⃣ Cria nova senha
  await passwordPage.fillNewPassword('Fernando@123');
  await passwordPage.fillConfirmPassword('Fernando@123');
  await passwordPage.clickSave();
  await passwordPage.expectSuccessMessageVisible();
});
