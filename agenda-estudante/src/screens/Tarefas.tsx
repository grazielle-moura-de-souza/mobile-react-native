// Aba "Tarefas": lista com FlatList; tocar em um item abre Detalhes
import { FlatList, Pressable, Text, StyleSheet } from 'react-native';
// useNavigation dá acesso à navegação de dentro da tela
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { tarefas } from '../data/tarefas';
import type { RootStackParamList } from '../types';

export default function Tarefas() {
  // Tipado com as rotas do Stack, pois "Detalhes" fica no Stack (navegador de fora)
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <FlatList
      data={tarefas} // array que será listado
      keyExtractor={(item) => item.id} // chave única de cada linha
      // como desenhar cada item
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          // ETAPA 4: abre Detalhes passando SÓ o id
          onPress={() => navigation.navigate('Detalhes', { id: item.id })}
        >
          <Text style={styles.titulo}>{item.titulo}</Text>
          <Text>{item.disciplina}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontSize: 18, fontWeight: 'bold' },
});
