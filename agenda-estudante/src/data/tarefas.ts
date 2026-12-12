// Formato de cada tarefa
export type Tarefa = {
  id: string;
  titulo: string;
  disciplina: string;
  descricao: string;
};

// Array fixo no código (o roteiro pede pelo menos seis itens)
export const tarefas: Tarefa[] = [
  { id: '1', titulo: 'Estudar React Navigation', disciplina: 'Programação Mobile', descricao: 'Revisar Stack, Drawer e Bottom Tabs para a N2.' },
  { id: '2', titulo: 'Ler sobre AsyncStorage', disciplina: 'Programação Mobile', descricao: 'Entender setItem, getItem e o uso de await.' },
  { id: '3', titulo: 'Modelar banco de dados', disciplina: 'Banco de Dados', descricao: 'Fazer o diagrama entidade-relacionamento de uma biblioteca.' },
  { id: '4', titulo: 'Resumo sobre ITIL', disciplina: 'Governança de TI', descricao: 'Escrever um resumo sobre as práticas do ITIL.' },
  { id: '5', titulo: 'Análise de riscos', disciplina: 'Segurança da Informação', descricao: 'Listar ameaças e controles de um sistema web.' },
  { id: '6', titulo: 'Cronograma do projeto', disciplina: 'Gestão de Projetos', descricao: 'Montar o cronograma com as entregas do semestre.' },
  { id: '7', titulo: 'Exercícios de redes', disciplina: 'Redes de Computadores', descricao: 'Resolver a lista sobre endereçamento IP.' },
  { id: '8', titulo: 'Revisar para a prova', disciplina: 'Programação Mobile', descricao: 'Refazer o app do zero sem consultar nada.' },
];
