# QA Challenge - Automação Playwright

Automação do desafio técnico para validação de login e recuperação de senha no sistema.

## Casos de teste automatizados

- Login com credenciais válidas
- Validação de campos obrigatórios e formatos inválidos
  - Email vazio ou inválido
  - Senha vazia ou menor que 8 caracteres
- Recuperação de senha e envio de token
- Validação de token
- Criação de nova senha (sucesso e erro se senhas diferentes)

## Como executar

1. Instalar dependências:

npm install

Rodar todos os testes:
npx playwright test

(Opcional) Ver relatório HTML:
npx playwright show-report
