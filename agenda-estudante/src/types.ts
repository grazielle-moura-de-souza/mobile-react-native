// Lista as rotas do Stack e o que cada uma recebe como parâmetro
export type RootStackParamList = {
  Menu: undefined; // não recebe nada
  Detalhes: { id: string }; // recebe só o id da tarefa
};
