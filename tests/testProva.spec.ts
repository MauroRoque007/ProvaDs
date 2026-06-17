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

  // escreva o teste a partir daqui

  //Informações iniciais
  await page.getByLabel("Número de Matrícula").fill("251637");
  await page.getByLabel("Nome Completo").fill("Mauro Alexandre da Silva Roque");
  await page.getByLabel('URL do Repositório').fill("https://github.com/MauroRoque007/ProvaDs.git");
  await page.getByRole('button', { name: 'Iniciar Prova' }).click();

  //primeira pergunta
  await page.getByLabel("Se a função possui erros de tipagem no TypeScript").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //segunda pergunta
  await page.getByLabel("Testa um único trecho de lógica de forma isolada, sem dependências externas").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //terceira pergunta
  await page.getByLabel("Testes unitários").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //quarta pergunta
  await page.getByLabel("Marca o próximo caso de teste como obrigatório").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //quinta pergunta
  await page.getByLabel("Porque são os mais caros de escrever, executar e manter").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //sexta pergunta
  await page.getByLabel("A velocidade de execução da suite de testes").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //setima pergunta
  await page.getByLabel("Teste unitário").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //oitava pergunta
  await page.getByLabel("Um conjunto de casos de teste agrupados em torno de uma funcionalidade ou preocupação").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //nona pergunta
  await page.getByLabel("Don't Repeat Yourself — evite duplicar conhecimento ou lógica").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  
  //decima pergunta
  await page.getByLabel("Para manter o teste rápido e determinístico, sem depender de um serviço externo").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  
  //11° pergunta
  await page.getByLabel("Incluir na lista de dependências um valor que é reatribuído dentro do próprio efeito").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //12° pergunta
  await page.getByLabel("Executar um efeito colateral (ex: buscar dados, configurar uma inscrição) após a renderização").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //13° pergunta
  await page.getByLabel("Um objeto de contexto acessível a todos os componentes filhos").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //14° pergunta
  await page.getByLabel("Os testes devem ser simples e legíveis — evite complexidade desnecessária").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //15° pergunta
  await page.getByLabel("Os serviços podem ser implantados, escalados e desenvolvidos de forma independente").click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  //16° pergunta
  await page.getByLabel("Uma função que valida os dados de entrada, salva no banco de dados e envia um e-mail").click();
  await page.getByRole('button', { name: 'Enviar' }).click();




  await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});
