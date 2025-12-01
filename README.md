# 🎯 Gerenciamento de Metas

Aplicativo fullstack para gerenciamento de metas semanais, permitindo que você acompanhe seu progresso e mantenha seus objetivos organizados.

## 📱 Sobre o Projeto

Este projeto consiste em uma aplicação completa de gerenciamento de metas com:
- **Backend**: API REST desenvolvida em Node.js com Fastify
- **Frontend Mobile**: Aplicativo React Native com Expo
- **Banco de Dados**: SQLite para armazenamento local

## ✨ Funcionalidades

- ✅ Cadastro de metas com frequência semanal desejada
- ✅ Registro de conclusões de metas
- ✅ Visualização de progresso semanal
- ✅ Histórico de metas completadas por dia
- ✅ Interface intuitiva e responsiva em português

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Fastify** - Framework web rápido e eficiente
- **Drizzle ORM** - ORM TypeScript-first
- **SQLite** - Banco de dados local
- **Zod** - Validação de schemas
- **TypeScript** - Tipagem estática

### Frontend Mobile
- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento React Native
- **Axios** - Cliente HTTP
- **Lucide React Native** - Biblioteca de ícones
- **Day.js** - Manipulação de datas
- **TypeScript** - Tipagem estática

## 🚀 Como Executar

### Pré-requisitos
- Node.js (v18 ou superior)
- npm ou yarn
- Expo Go (para testar no celular)

### Backend

1. Clone o repositório
```bash
git clone https://github.com/alison010102/App-Gerenciamento-de-Metas.git
cd App-Gerenciamento-de-Metas
```

2. Instale as dependências
```bash
npm install
```

3. O banco de dados SQLite será criado automaticamente na primeira execução

4. Inicie o servidor
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3333`

### Frontend Mobile

1. Entre na pasta mobile
```bash
cd mobile
```

2. Instale as dependências
```bash
npm install
```

3. Configure o IP do backend
   - Abra `mobile/src/services/api.ts`
   - Altere o `baseURL` para o IP da sua máquina (ex: `http://192.168.1.7:3333`)

4. Inicie o Expo
```bash
npx expo start
```

5. Escaneie o QR Code com o app Expo Go no seu celular

## 📡 API Endpoints

### Metas
- `POST /goals` - Criar nova meta
- `GET /pending-goals` - Listar metas pendentes da semana

### Conclusões
- `POST /completions` - Registrar conclusão de meta

### Resumo
- `GET /summary` - Obter resumo semanal

## 🎨 Paleta de Cores

O aplicativo utiliza uma paleta de cores moderna e harmoniosa:

- **Primary**: `#16697A` - Azul petróleo
- **Secondary**: `#489FB5` - Azul claro
- **Tertiary**: `#82C0CC` - Azul pastel
- **Background**: `#EDE7E3` - Bege claro
- **Accent**: `#FFA62B` - Laranja vibrante

## 📂 Estrutura do Projeto

```
.
├── src/
│   ├── db/              # Configuração do banco de dados
│   ├── functions/       # Lógica de negócio
│   ├── http/            # Rotas e servidor
│   └── env.ts           # Variáveis de ambiente
├── mobile/
│   └── src/
│       ├── components/  # Componentes reutilizáveis
│       ├── constants/   # Constantes (cores, etc)
│       ├── screens/     # Telas do app
│       └── services/    # Integração com API
└── dev.db              # Banco de dados SQLite
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📄 Licença

Este projeto está sob a licença MIT.

---

Desenvolvido com ❤️ por [Alison Alves]
