// Tela "Sobre": tela simples com informações do app
import { View, Text, StyleSheet } from 'react-native';

export default function Sobre() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Sobre</Text>
      <Text style={styles.texto}>
        Agenda do Estudante: app de estudo de React Navigation (Programação Mobile).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  texto: { textAlign: 'center' },
});
