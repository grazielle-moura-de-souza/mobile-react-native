// Aba "Hoje": título e texto de boas-vindas
import { View, Text, StyleSheet } from 'react-native';

export default function Hoje() {
  return (
    // View agrupa os elementos; todo texto precisa estar dentro de Text
    <View style={styles.container}>
      <Text style={styles.titulo}>Agenda do Estudante</Text>
      <Text style={styles.texto}>Bem-vindo! Organize aqui as suas tarefas.</Text>
    </View>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  texto: { fontSize: 16, textAlign: 'center' },
});
