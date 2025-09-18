import { test, expect } from '@playwright/test';
import LoginPage from '../pages/login-page';

test.describe('Fluxo de Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Deve abrir a página e fazer login com credenciais válidas', async () => {
    await loginPage.emailInput.fill('fernandodsvieira@gmail.com');
    await loginPage.passwordInput.fill('Fernando@123');
    await loginPage.loginButton.click();

    await expect(loginPage.page).toHaveURL('https://homolog-convictus-cms.onrender.com/');
  });

  test.describe('Validações de Campos', () => {

    test.describe('Campo Email', () => {
      test('Deve exibir erro quando email não tem formato válido', async () => {
        await loginPage.emailInput.fill('fernando');// email inválido
        await loginPage.passwordInput.fill('Fernando@123'); 
        await loginPage.loginButton.click();

        // valida que algum elemento da página contém o texto
        await expect(loginPage.page.locator('#InputErrorText').first()).toContainText('email must be a valid email');
      });

      test('Deve exibir erro quando email não for preenchido', async () => {
        await loginPage.emailInput.fill('');// email inválido
        await loginPage.passwordInput.fill('Fernando@123'); 
        await loginPage.loginButton.click();

        // valida que algum elemento da página contém o texto
        await expect(loginPage.page.locator('#InputErrorText').first()).toContainText('Campo Obrigatório');
      });
    });

    test.describe('Campo Senha', () => {
      test('Deve exibir erro quando senha não for preenchida', async () => {
        await loginPage.emailInput.fill('fernandodsvieira@gmail.com'); // email válido
        await loginPage.passwordInput.fill(''); // senha vazia
        await loginPage.loginButton.click();

        await expect(loginPage.page.locator('body')).toContainText('Campo obrigatório');
      });

      test('Deve exibir erro quando senha não tem formato válido', async () => {
        await loginPage.emailInput.fill('fernandodsvieira@gmail.com'); // email válido
        await loginPage.passwordInput.fill('fer'); // senha vazia
        await loginPage.loginButton.click();
        await expect(loginPage.page.locator('#InputErrorText').first()).toContainText('Mínimo 8 caracteres');
      });
    });

  });

});
