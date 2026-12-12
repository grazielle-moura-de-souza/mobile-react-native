// ETAPA 3: formulário do apelido salvo com AsyncStorage
import { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Perfil() {
  const [texto, setTexto] = useState(''); // o que está sendo digitado
  const [salvo, setSalvo] = useState(''); // apelido já gravado

  // Roda uma vez quando a tela é montada: carrega o apelido guardado
  useEffect(() => {
    AsyncStorage.getItem('apelido').then((valor) => {
      if (valor) setSalvo(valor); // só atualiza se existir algo salvo
    });
  }, []);

  // Grava no aparelho e atualiza a saudação
  async function salvar() {
    await AsyncStorage.setItem('apelido', texto); // espera terminar de gravar
    setSalvo(texto);
  }

  return (
    <View style={styles.container}>
      {/* Campo de digitação ligado ao estado "texto" */}
      <TextInput
        style={styles.input}
        placeholder="Digite seu apelido"
        value={texto}
        onChangeText={setTexto}
      />
      <Button title="Salvar" onPress={salvar} />
      {/* A saudação só aparece se houver apelido salvo */}
      {salvo !== '' && <Text style={styles.saudacao}>Olá, {salvo}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10, marginBottom: 12 },
  saudacao: { fontSize: 20, marginTop: 20, textAlign: 'center' },
});
