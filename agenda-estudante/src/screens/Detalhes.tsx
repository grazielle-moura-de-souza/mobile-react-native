// Tela "Detalhes": recebe o id, procura a tarefa no array e mostra os dados
import { View, Text, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { tarefas } from '../data/tarefas';
import type { RootStackParamList } from '../types';

// Tipo das props: dá acesso a route.params.id
type Props = NativeStackScreenProps<RootStackParamList, 'Detalhes'>;

export default function Detalhes({ route }: Props) {
  const { id } = route.params; // lê o parâmetro enviado pela lista
  const tarefa = tarefas.find((t) => t.id === id); // procura a tarefa

  // Proteção caso o id não exista
  if (!tarefa) {
    return (
      <View style={styles.container}>
        <Text>Tarefa não encontrada.</Text>
      </View>
    );
  }

  // Mostra título, disciplina e descrição
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{tarefa.titulo}</Text>
      <Text style={styles.disciplina}>{tarefa.disciplina}</Text>
      <Text>{tarefa.descricao}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  disciplina: { fontSize: 16, color: '#555', marginBottom: 12 },
});
