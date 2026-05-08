# Social Places App - Projeto PI

Este é um aplicativo mobile desenvolvido em **React Native** (com Expo) focado na descoberta, avaliação e compartilhamento de locais de interesse (restaurantes, bares, mercados, etc.), integrando funcionalidades de rede social.

## 🚀 Status do Projeto
Atualmente, o projeto encontra-se na fase de **Protótipo Funcional**, com a estrutura base de navegação e autenticação já implementada.

## 🛠️ Tecnologias Utilizadas

- **Framework:** [Expo](https://expo.dev/) / [React Native](https://reactnative.dev/)
- **Linguagem:** TypeScript
- **Navegação:** [React Navigation](https://reactnavigation.org/) (Stack & Bottom Tabs)
- **Gerenciamento de Estado:** Context API (para Autenticação)
- **Estilização:** StyleSheet (Estilos Nativos)
- **Ícones:** Expo Install (Material Community Icons / FontAwesome)

## 📂 Estrutura de Pastas

```text
/
├── App.tsx             # Ponto de entrada e configuração de Context Providers
├── index.js            # Registro do componente raiz
├── app.json            # Configuração do Expo
├── src/
│   ├── components/     # Componentes reutilizáveis (Card, Botões, etc.)
│   ├── navigation/     # Configuração das rotas (AppNavigator, MainNavigator)
│   ├── screens/        # Telas da aplicação
│   ├── store/          # Contextos e estados globais (AuthContext)
│   ├── assets/         # Imagens e recursos estáticos
│   ├── services/       # Integrações com API (Axios)
│   └── utils/          # Funções utilitárias
```

## 🔑 Autenticação (Modo de Teste)

Para facilitar o desenvolvimento conjunto, foi implementada uma validação simples no `AuthContext`:

- **E-mail:** `admin@teste.com`
- **Senha:** `123456`

O fluxo de autenticação alterna automaticamente entre a tela de Login e a Navegação Principal (Abas).

## 📱 Funcionalidades Implementadas

- [x] **Navegação Base:** Fluxo entre Login e App.
- [x] **Tab Navigation:** Abas inferiores para Início, Explorar, Favoritos e Perfil.
- [x] **Home Screen:** Listagem de locais em destaque com componentes de card customizados.
- [x] **Auth Flow:** Gerenciamento global de estado de login.

## 🗺️ Roadmap / Próximos Passos

1. **DetailScreen:** Implementar a visualização completa de um local ao clicar no card da Home.
2. **Integração com API:** Substituir os dados mockados por chamadas reais via Axios.
3. **Exploração:** Implementar busca e filtros na `ExploreScreen`.
4. **Adição de Locais:** Desenvolver o formulário na `AddEditScreen`.
5. **Persistência de Dados:** Implementar `AsyncStorage` para manter o login ativo após fechar o app.

## ⚙️ Como Executar

1. Certifique-se de ter o **Node.js** e o **Expo Go** instalado.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npx expo start
   ```
4. Escaneie o QR Code com o app Expo Go.

---
*Este projeto faz parte de uma iniciativa de PI (Projeto Integrador).*
