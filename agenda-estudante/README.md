# Agenda do Estudante

App mobile de agenda de tarefas, feito na disciplina de Programação Mobile para praticar os três tipos de navegação do **React Navigation**.

## O que o app tem
- **Abas (Bottom Tabs):** telas *Hoje* e *Tarefas*
- **Menu lateral (Drawer):** *Principal* (as abas), *Perfil* e *Sobre*
- **Stack:** abre a tela de *Detalhes* ao tocar em uma tarefa, recebendo os dados por parâmetro
- **Perfil:** formulário de apelido salvo no aparelho com **AsyncStorage**, que continua salvo depois de fechar o app
- Lista fixa de tarefas por disciplina, com ícones nas abas

## Tecnologias
React Native · Expo · TypeScript · React Navigation 7 (Bottom Tabs, Drawer e Native Stack) · AsyncStorage

## Como rodar
Pré-requisitos: Node.js LTS e o app **Expo Go** no celular.

```bash
git clone https://github.com/grazielle-moura-de-souza/mobile-react-native.git
cd mobile-react-native/agenda-estudante
npm install
npx expo start -c
```

Leia o QR code com o Expo Go (celular e computador na mesma rede Wi-Fi). O `-c` limpa o cache, necessário por causa do Drawer.

## Estrutura
```
App.tsx                ← navegadores (Stack > Drawer > Tabs)
src/
  screens/             ← Hoje, Tarefas, Perfil, Sobre, Detalhes
  data/tarefas.ts      ← lista fixa de tarefas
  types.ts             ← tipos das rotas
```

---
👩‍💻 Grazielle Moura · [LinkedIn](https://www.linkedin.com/in/graziellemoura-ti)
