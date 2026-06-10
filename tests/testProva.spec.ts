import { test, expect } from '@playwright/test';

const MEU_RM   = '251637'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

    // Q1
    await page.getByText('Testa um único trecho de lógica de forma isolada, sem dependências externas').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q2
    await page.getByText('Porque são os mais caros de escrever, executar e manter').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q3
    await page.getByText('Incluir na lista de dependências um valor que é reatribuído dentro do próprio efeito').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q4
    await page.getByText('Para manter o teste rápido e determinístico, sem depender de um serviço externo').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q5
    await page.getByText('Os serviços podem ser implantados, escalados e desenvolvidos de forma independente').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q6
    await page.getByText("Don't Repeat Yourself — evite duplicar conhecimento ou lógica").click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q7
    await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q8
    await page.getByText('Testes unitários').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q9
    await page.getByText('Uma tupla com o valor atual do estado e uma função de atualização').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q10
    await page.getByText('Uma função que valida os dados de entrada, salva no banco de dados e envia um e-mail').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q11
    await page.getByText('Executa uma função de configuração antes de cada caso de teste individualmente').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q12
    await page.getByText('A porcentagem do código de produção executada pela suíte de testes').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q13
    await page.getByText('Teste de integração').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q14
    await page.getByText('Quantas vezes a função foi chamada e com quais argumentos').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q15
    await page.getByText('Um conjunto de casos de teste agrupados em torno de uma funcionalidade ou preocupação').click();
    await page.getByRole('button', { name: 'Próxima' }).click();

    // Q16
    await page.getByText('Executar um efeito colateral').click();




  

  // await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});