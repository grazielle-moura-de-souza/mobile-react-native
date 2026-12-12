// App.tsx: ponto de entrada. Aqui ficam todos os navegadores do app.

// NavigationContainer: guarda o estado da navegação. Só pode existir UM, por fora de tudo.
import { NavigationContainer } from '@react-navigation/native';
// Funções que criam cada tipo de navegador
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Ícones das abas
import { Ionicons } from '@expo/vector-icons';

// Telas (cada uma em seu arquivo, dentro de src/screens)
import Hoje from './src/screens/Hoje';
import Tarefas from './src/screens/Tarefas';
import Perfil from './src/screens/Perfil';
import Sobre from './src/screens/Sobre';
import Detalhes from './src/screens/Detalhes';

// Lista fixa de tarefas e tipo das rotas do Stack
import { tarefas } from './src/data/tarefas';
import type { RootStackParamList } from './src/types';

// Criação dos três navegadores
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

// ETAPA 1: navegador de abas (Hoje e Tarefas)
function Abas() {
  return (
    // headerShown: false esconde o cabeçalho das abas e deixa só o do Drawer (etapa 2)
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Hoje"
        component={Hoje}
        options={{
          title: 'Hoje', // texto da aba
          // ícone da aba; color e size são enviados pelo próprio navegador
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="today-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Tarefas"
        component={Tarefas}
        options={{
          title: 'Tarefas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// ETAPA 2: menu lateral (Drawer) por fora das abas
function MenuLateral() {
  return (
    <Drawer.Navigator>
      {/* O componente de "Principal" é o próprio navegador de abas */}
      <Drawer.Screen name="Principal" component={Abas} />
      <Drawer.Screen name="Perfil" component={Perfil} />
      <Drawer.Screen name="Sobre" component={Sobre} />
    </Drawer.Navigator>
  );
}

// ETAPA 4: Native Stack é o navegador mais externo
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* 1ª tela: o Drawer inteiro, sem o cabeçalho do Stack */}
        <Stack.Screen
          name="Menu"
          component={MenuLateral}
          options={{ headerShown: false, title: 'Voltar' }}
        />
        {/* 2ª tela: Detalhes. O título do cabeçalho é o título da tarefa */}
        <Stack.Screen
          name="Detalhes"
          component={Detalhes}
          options={({ route }) => ({
            // procura a tarefa pelo id recebido; se não achar, usa "Detalhes"
            title: tarefas.find((t) => t.id === route.params.id)?.titulo ?? 'Detalhes',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
