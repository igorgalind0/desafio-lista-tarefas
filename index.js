const inquirer = require('inquirer');
const chalk = require('chalk');

const tarefas = [];

function escolha() {
  inquirer
    .prompt({
      type: 'list',
      name: 'action',
      message: 'Lista de Tarefas',
      choices: [
        'Adicionar tarefa',
        'Exibir lista',
        'Marcar tarefa como concluída',
        'Sair do sistema',
      ],
    })
    .then((answer) => {
      const action = answer.action;

      if (action === 'Adicionar tarefa') {
        adicionarTarefa();
      } else if (action === 'Exibir lista') {
        exibirLista();
      } else if (action === 'Marcar tarefa como concluída') {
        marcarTarefa();
      } else if (action === 'Sair do sistema') {
        console.log(
          chalk.bgBlue.black('\nObrigado por usar a lista de tarefas!\n')
        );

        const concluidas = tarefas.filter((t) => t.concluida).length;
        const pendentes = tarefas.filter((t) => !t.concluida).length;
        const ultima = tarefas[tarefas.length - 1];

        console.log(chalk.green(`Tarefas concluídas: ${concluidas}`));
        console.log(chalk.yellow(`Tarefas pendentes: ${pendentes}`));

        if (ultima) {
          console.log(chalk.cyan(`Última tarefa adicionada: "${ultima.nome}"`));
        } else {
          console.log(chalk.cyan('Nenhuma tarefa foi adicionada.'));
        }

        process.exit();
      }
    })
    .catch((err) => console.log(err));
}

function adicionarTarefa() {
  inquirer
    .prompt({
      name: 'tarefaNome',
      message: 'Qual tarefa você quer adicionar?',
      validate: (input) => input.trim() !== '' || 'Digite um nome válido.',
    })
    .then((answer) => {
      const tarefaNome = answer.tarefaNome;
      definirPrioridade(tarefaNome);
    })
    .catch((err) => console.log(err));
}

function definirPrioridade(tarefaNome) {
  inquirer
    .prompt({
      type: 'list',
      name: 'prioridade',
      message: 'Qual a prioridade da tarefa?',
      choices: ['Baixa', 'Média', 'Alta'],
    })
    .then((answer) => {
      const prioridade = answer.prioridade;

      const novaTarefa = {
        nome: tarefaNome,
        prioridade,
        concluida: false,
      };

      tarefas.push(novaTarefa);

      console.log(
        chalk.green(
          `Tarefa "${tarefaNome}" adicionada com prioridade ${prioridade}.`
        )
      );

      escolha();
    })
    .catch((err) => console.log(err));
}

function exibirLista() {
  if (tarefas.length === 0) {
    console.log(chalk.bgRed.black('Nenhuma tarefa adicionada ainda.'));
    return escolha();
  }

  console.log(chalk.cyan('\n📋 Lista de Tarefas:\n'));

  tarefas.forEach((tarefa, index) => {
    let cor;
    if (tarefa.prioridade === 'Alta') cor = chalk.red;
    else if (tarefa.prioridade === 'Média') cor = chalk.yellow;
    else cor = chalk.green;

    const status = tarefa.concluida
      ? chalk.strikethrough('Concluída')
      : 'Pendente';

    console.log(
      `${chalk.blue(index + 1 + '.')} ${cor(tarefa.nome)} - Prioridade: ${
        tarefa.prioridade
      } - ${status}`
    );
  });

  escolha();
}

function marcarTarefa() {
  if (tarefas.length === 0) {
    console.log(chalk.bgRed.black('Nenhuma tarefa para marcar.'));
    return escolha();
  }

  const tarefasPendentes = tarefas.filter((t) => !t.concluida);

  if (tarefasPendentes.length === 0) {
    console.log(chalk.green('🎉 Todas as tarefas já foram concluídas!'));
    return escolha();
  }

  inquirer
    .prompt({
      type: 'list',
      name: 'tarefaSelecionada',
      message: 'Qual tarefa você quer marcar como concluída?',
      choices: tarefasPendentes.map((t) => t.nome),
    })
    .then((answer) => {
      const nomeSelecionado = answer.tarefaSelecionada;
      const tarefa = tarefas.find((t) => t.nome === nomeSelecionado);

      tarefa.concluida = true;

      console.log(
        chalk.green(`✔ Tarefa "${tarefa.nome}" marcada como concluída!`)
      );
      escolha();
    })
    .catch((err) => console.log(err));
}

escolha();
