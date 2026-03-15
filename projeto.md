# Projeto: Base de Conhecimento de Franquias

## 1. Objetivo do Projeto

Criar uma aplicação web interna para centralizar documentos e informações operacionais das franquias atendidas pelo suporte.

Atualmente as regras de negócio e documentações ficam armazenadas localmente nas máquinas dos analistas, o que dificulta:

- Compartilhamento de conhecimento
- Treinamento de novos analistas
- Consulta rápida de regras específicas de cada franquia
- Controle de customizações e integrações

O sistema terá como objetivo centralizar essas informações em uma plataforma online acessível para todos os analistas do suporte.

---

# 2. Escopo do Sistema

O sistema permitirá:

- Cadastro de franquias
- Upload de documentos (materiais e treinamentos)
- Cadastro de contatos das franquias
- Registro de customizações do sistema
- Registro de integrações
- Controle de responsáveis (analista principal e backup)
- Histórico de alterações
- Campo de observações para comunicação interna entre analistas

---

# 3. Perfis de Usuário

O sistema terá apenas dois níveis de acesso:

### Usuário Consulta
- Visualizar Franquias
- Visualizar Documentos
- Visualizar Integrações
- Visualizar Customizações
- Visualizar Observações

### Usuário Administrador
- Cadastrar Franquias
- Editar Franquias
- Adicionar Documentos
- Cadastrar Integrações
- Cadastrar Customizações
- Adicionar Observações
- Alterar Responsáveis

---

# 4. Stack Tecnológica

| Camada | Tecnologia |
|------|------|
Frontend | Next.js
Backend | Next.js API Routes
ORM | Prisma
Banco de Dados | PostgreSQL (Supabase)
Armazenamento de Arquivos | Supabase Storage
Hospedagem | Vercel
Autenticação | NextAuth ou autenticação simples por sessão
Linguagem | TypeScript

---

# 5. Arquitetura do Sistema

O projeto utiliza uma **Clean Architecture Simplificada (Arquitetura em Camadas)**, fortemente orientada a interfaces e Injeção de Dependência (DI). 

Essa abordagem garante que as regras de negócio sejam o centro da aplicação, totalmente agnósticas a frameworks externos, bancos de dados ou protocolos de comunicação (HTTP).

### Objetivos da Arquitetura:
- **Desacoplamento de Infraestrutura:** Isolar o banco de dados e ferramentas externas.
- **Manutenibilidade:** Código organizado, testável e de fácil leitura.
- **Flexibilidade Técnica:** Possibilidade de trocar o ORM (ex: Prisma para TypeORM) ou o Banco de Dados sem alterar as regras de negócio.
- **Independência de Framework:** Facilidade para migrar do Next.js API Routes para Express, Fastify ou NestJS, caso necessário.
- **Evolução Segura:** Possibilidade de ajustar ou expandir regras de negócio sem quebrar contratos de API.

###  Fluxo de Dados e Camadas (Data Flow)

O fluxo de uma requisição segue um caminho rigoroso de fora (HTTP) para dentro (Domínio) e vice-versa, utilizando interfaces para inverter o controle de dependências:

1. **Route (HTTP):** Recebe a requisição e direciona ao Controller.
2. **Controller:** Valida o payload de entrada utilizando **DTOs** (Data Transfer Objects).
3. **IService (Interface):** O Controller chama um contrato de serviço, não a sua implementação direta.
4. **Service (Implementação):** Recebe o DTO, utiliza o AutoMapper para convertê-lo em uma **Entity (Domain Model)** e executa as regras de negócio.
5. **IRepository (Interface):** O Service solicita a persistência dos dados através de um contrato de repositório (definido na camada de Domain).
6. **Repository (Implementação):** Implementa o contrato do `IRepository`, traduzindo a Entidade para o formato do banco utilizando o ORM (Prisma na camada de Infra).
7. **Database:** Persistência final dos dados.

**Fluxo visual simplificado:**
`Route → Controller (DTO) → IService → Service (Entity) → IRepository → Repository (Prisma) → Database`

# 6. Estrutura de Pastas
```shell
├── app/
|  ├── api/
|  |  ├── controller/   # Lida com requisições HTTP, valida o formato da entrada usando DTOs e retorna as respostas.
|  |  ├── di/           # (Dependency Injection) O "Composition Root". Configura e injeta todas as dependências do sistema.
|  |  ├── domain/       # (Onde ficam os seus BOs/Entities). O núcleo da aplicação. Contém as regras de negócio puras e modelos de domínio.
|  |  ├── dto/          # (Data Transfer Objects). Contratos de entrada e saída da API. Não contêm lógica, apenas estruturação de dados.
|  |  ├── infra/        # Integrações externas e configuração de ferramentas (ex: Singleton do Prisma Client).
|  |  ├── repository/   # Camada de acesso a dados. Recebe as Entidades do Service e as persiste no banco usando a Infra.
|  |  ├── routes/       # Mapeamento dos endpoints (URLs) direcionando para os métodos dos Controllers.
|  |  └── service/      # Casos de Uso (Use Cases). Orquestra a lógica: recebe DTOs, converte para Entities (via AutoMapper) e chama os 
|  └── generated
|     └── prisma
└── prisma
```
---

# 7. Modelagem do Banco de Dados

O banco de dados relacional (PostgreSQL) é gerenciado através do **Prisma ORM**, garantindo tipagem estática, migrações seguras e facilidade de manutenção.

A modelagem foi desenhada para suportar o histórico de vínculos (tabelas intermediárias com datas de ativação/desativação) e um controle de acesso baseado em papéis (RBAC).

###  Decisões de Modelagem (MVP e Rastreabilidade)
- **Perfis de Acesso:** A entidade `Analyst` possui o enum `Role` (ADMIN ou CONSULTA) para segregação de privilégios.
- **Auditoria Simplificada (MVP):** Para evitar a complexidade excessiva de tabelas de histórico completo (Event Sourcing), o sistema adota uma rastreabilidade focada na última alteração. As tabelas principais utilizam o recurso `@updatedAt` do Prisma e registram a autoria da última modificação através do campo `updatedById`, referenciando o `Analyst` responsável.
- **Domínios de Vínculo (N:M):** Customizações, Integrações e Responsabilidades utilizam tabelas de junção explícitas para manter o histórico de períodos de vigência (`activatedAt`, `deactivatedAt`).

# 8. Endpoints da API

A API segue o padrão **RESTful**, utilizando os verbos HTTP adequados para cada operação e retornando os respectivos Status Codes (ex: `200 OK`, `201 Created`, `400 Bad Request`, `403 Forbidden`).

O tráfego de dados é validado através de **DTOs** (Data Transfer Objects) na camada de entrada (Controllers).

### 🔐 Autenticação e Autorização
Todas as rotas exigem autenticação. O nível de permissão (RBAC) necessário para cada endpoint está sinalizado na coluna **Acesso**:
* **Todos:** Disponível para usuários `CONSULTA` e `ADMIN`.
* **Admin:** Restrito apenas a usuários com o perfil `ADMIN`.

---

### Franquias (Franchises)

| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/franchises` | Lista todas as franquias cadastradas. | Todos |
| **GET** | `/api/franchises/:id` | Retorna os detalhes completos de uma franquia específica. | Todos |
| **POST** | `/api/franchises` | Cadastra uma nova franquia no sistema. | Admin |
| **PUT** | `/api/franchises/:id` | Atualiza os dados de uma franquia existente. | Admin |
| **PATCH**| `/api/franchises/:id/status`| Ativa ou desativa uma franquia (Soft Delete). | Admin |

---

### Analistas e Responsáveis (Analysts)

| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/analysts` | Lista todos os analistas de suporte. | Todos |
| **POST** | `/api/analysts` | Cadastra um novo analista e define seu perfil (`Role`). | Admin |
| **PUT** | `/api/analysts/:id` | Atualiza os dados ou permissões de um analista. | Admin |
| **POST** | `/api/franchises/:id/responsibilities`| Vincula um analista principal e/ou backup a uma franquia. | Admin |

---

### Regras de Negócio e Documentos (Rules & Documents)

| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/franchises/:id/rules` | Lista as regras de negócio de uma franquia. | Todos |
| **POST** | `/api/franchises/:id/rules` | Adiciona uma nova regra de negócio. | Admin |
| **GET** | `/api/franchises/:id/documents`| Lista todos os documentos gerais e vinculados a regras. | Todos |
| **POST** | `/api/documents/upload` | Faz o upload de um arquivo para o Supabase Storage. | Admin |
| **POST** | `/api/documents` | Salva o registro e a URL do documento no banco. | Admin |

---

### Customizações e Integrações (Customizations & Integrations)

| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/customizations` | Lista o catálogo geral de customizações possíveis. | Todos |
| **POST** | `/api/customizations` | Cria uma nova customização no catálogo. | Admin |
| **POST** | `/api/franchises/:id/customizations`| Ativa uma customização para uma franquia específica. | Admin |
| **GET** | `/api/integrations` | Lista o catálogo geral de integrações. | Todos |
| **POST** | `/api/franchises/:id/integrations`| Vincula uma integração a uma franquia. | Admin |

---

### Observações Internas (Notes)

| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/franchises/:id/notes` | Lista o histórico de observações de uma franquia. | Todos |
| **POST** | `/api/franchises/:id/notes` | Adiciona uma nova observação (registra o `authorId`). | Admin |

# 9. Fluxo de Upload de Documentos (Direct Upload)

Para contornar as limitações de tamanho de payload (payload limits) inerentes a ambientes Serverless (como as API Routes do Next.js na Vercel), o sistema adota o padrão arquitetural de **Upload Direto**.

Neste formato, a API backend não manipula arquivos binários pesados. O trabalho sujo de transferência de dados ocorre diretamente entre o navegador do cliente e o provedor de armazenamento, garantindo alta performance e baixo custo de processamento no servidor.

### Passo a Passo do Upload (Client-to-Storage)

1. **Seleção (Frontend):** O usuário com perfil `ADMIN` seleciona o arquivo (PDF, imagem ou vídeo) na interface.
2. **Transferência Binária (Supabase SDK):** O cliente React/Next.js utiliza o token de sessão do usuário e o SDK do Supabase para enviar o arquivo *diretamente* para o *bucket* do Supabase Storage.
3. **Geração da URL:** O Supabase Storage processa o arquivo e retorna a URL pública (ou o *path* interno) do documento recém-criado.
4. **Envio de Metadados (Frontend → API):** O frontend monta um payload JSON leve contendo a URL gerada e os dados do formulário (ex: `franchiseId`, `ruleId`) e envia via `POST` para o endpoint `/api/documents`.
5. **Persistência (Backend):** O Controller recebe a requisição, o Service orquestra as regras de negócio, e o Repository salva o registro no PostgreSQL via Prisma. A API apenas arquiva a "referência" do documento.

**Vantagens desta abordagem:**
* **Zero Gargalo na API:** A Vercel processa apenas a requisição JSON de poucos kilobytes.
* **Escalabilidade:** Permite o upload de arquivos de vídeos longos de treinamento sem risco de `Timeout` (504 Gateway Time-out) na API.
* **Segurança Integrada:** O Supabase Storage respeita as regras de RLS (Row Level Security), garantindo que apenas usuários autenticados possam realizar a subida do arquivo.

---

# 10. Roadmap de Desenvolvimento

O ciclo de desenvolvimento seguirá uma abordagem iterativa e incremental, priorizando a estabilidade da infraestrutura e da API antes da construção das interfaces visuais complexas.

O projeto foi dividido em 5 fases cronológicas:

### Fase 1: Fundação do Backend e Banco de Dados
- [ ] Configuração inicial do projeto (Next.js, TypeScript).
- [ ] Criação da estrutura de pastas (Clean Architecture).
- [ ] Configuração do Prisma ORM e conexão com o banco de dados (PostgreSQL/Supabase).
- [ ] Criação das `Interfaces` de Domínio (`IRepository`, `IService`).
- [ ] Implementação do padrão Singleton para o Prisma Client.
- [ ] Desenvolvimento dos Controllers, Services e Repositories principais.

### Fase 2: Testes e Validação Local
- [ ] Configuração das variáveis de ambiente (`.env.local`).
- [ ] Execução das migrações do banco de dados (`npx prisma migrate dev`).
- [ ] Criação da *Collection* no Postman com todos os payloads de teste.
- [ ] Testes de requisições locais (Cadastros, Listagens e Relacionamentos N:M).
- [ ] Validação do registro de auditoria (`updatedById` e `@updatedAt`).

### Fase 3: Integração de Storage (Uploads)
- [ ] Configuração do *bucket* no Supabase Storage.
- [ ] Implementação da lógica de Upload Direto (SDK do Supabase no client-side).
- [ ] Criação do endpoint `POST /api/documents` para salvar a URL e os metadados.
- [ ] Testes de upload com arquivos reais (PDFs e imagens).

### Fase 4: Frontend MVP (Modo Leitura/Consulta)
*Nota: Nesta fase, o banco será populado exclusivamente via Postman para agilizar a entrega de valor.*
- [ ] Configuração do roteamento do frontend (Next.js App Router/Pages).
- [ ] Desenvolvimento do layout base (Sidebar, Header, Tema).
- [ ] Implementação da autenticação e proteção de rotas (Sessão/NextAuth).
- [ ] Criação das telas de listagem (Tabela de Franquias, Catálogo de Documentos).
- [ ] Criação da tela de Detalhes da Franquia (Visualização de regras, notas, contatos).
- [ ] **Aprovação:** Validação da interface e usabilidade com os analistas.

### Fase 5: Frontend Completo (Modo Escrita/Admin)
- [ ] Criação dos formulários de cadastro e edição de Franquias.
- [ ] Implementação do formulário de vínculos (Responsáveis, Customizações, Integrações).
- [ ] Interface para adição de Notas/Observações internas.
- [ ] Interface gráfica para o Upload de Documentos.
- [ ] Testes End-to-End (E2E) do fluxo completo.

# 11. Possíveis Expansões Futuras

Para garantir agilidade na primeira entrega (MVP), o escopo inicial foi focado nas operações essenciais de gestão e consulta. No entanto, a arquitetura orientada a interfaces foi desenhada prevendo as seguintes evoluções para o ciclo de vida do produto:

* **Busca Avançada e Sistema de Tags:**
    Implementação de filtros combinados (cross-filtering) e tagueamento global. Isso permitirá cruzar dados de regras de negócio, notas e documentos de forma rápida e intuitiva.
* **Versionamento Real de Documentos:**
    Aproveitando o campo `version` já existente no banco de dados, a ideia é criar uma interface que permita aos analistas acessar e restaurar versões antigas de um manual ou procedimento, garantindo segurança contra sobrescritas acidentais.
* **Histórico Completo de Alterações (Audit Trail):**
    Evoluir o modelo atual (que rastreia apenas a última modificação via `updatedById`) para uma tabela dedicada de *Audit Logs*. Isso criará uma "linha do tempo" exata mostrando quem alterou qual campo, de qual valor para qual valor.
* **Integração com IA e Busca Semântica:**
    Processar os PDFs e documentos armazenados utilizando *Embeddings* vetoriais. Isso permitirá que o analista faça uma pergunta em linguagem natural (ex: *"Qual é a regra de devolução da franquia X?"*) e a IA retorne a resposta exata extraída de dentro dos documentos cadastrados (padrão RAG).