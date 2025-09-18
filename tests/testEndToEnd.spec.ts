import test from '@playwright/test'
import LoginPage from '../pages/login-page'
import ForgotPasswordPage from '../pages/forgot-password-page'
import NewPasswordPage from '../pages/new-password'



test('Fluxo completo de recuperação de senha', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const forgotPage = new ForgotPasswordPage(page)
  const newPasswordPage = new NewPasswordPage(page)


  // Acessa a página de login
  await loginPage.goto()
  await page.getByRole('link', { name: 'Clique e recupere' }).click();

  //  Insere o email para recuperação (inserir um email válido na plataforma)
  await forgotPage.emailInput.fill('fernandodsvieira@gmail.com')

  //  Clica em "Validar nova senha" e espera o campo do token
  await forgotPage.sendButton.click()

  //  Preenche nova senha e confirmação
  await newPasswordPage.fillNewPassword('Fernando@123')
  await newPasswordPage.fillConfirmPassword('Fernando@123')
  await newPasswordPage.clickSave()

  // Valida mensagem de sucesso da alteração de senha
  await newPasswordPage.expectSuccessMessageVisible()


})
