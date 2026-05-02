# 🚀 Franchise Knowledge Base (Base de Conhecimento de Franquias)

> Uma plataforma web desenvolvida para centralizar, organizar e otimizar a gestão de conhecimento operacional e regras de negócio de franquias.

## 🎯 O Problema & A Solução

**O Cenário:** Em muitas operações de suporte, regras de negócio específicas, documentações e manuais ficam dispersos nas máquinas locais dos analistas. Isso gera silos de informação, dificulta o treinamento (onboarding) de novos colaboradores e atrasa o atendimento.

**A Solução:** Desenvolvi este sistema para centralizar todas essas informações em uma única plataforma na nuvem. A aplicação permite que analistas de suporte acessem rapidamente regras específicas, integrações, customizações e histórico de observações de qualquer franquia, aumentando significativamente a eficiência operacional.

## 💻 Tecnologias Utilizadas

Este projeto foi construído utilizando as melhores e mais modernas práticas do mercado:

*   **Frontend & Backend:** [Next.js](https://nextjs.org/) (App Router) com React
*   **Linguagem:** TypeScript (Tipagem estática ponta a ponta)
*   **Banco de Dados:** PostgreSQL (via [Supabase](https://supabase.com/))
*   **ORM:** [Prisma](https://www.prisma.io/) (com padrão Singleton e tipagem forte)
*   **Armazenamento (Storage):** Supabase Storage
*   **Deploy & Hospedagem:** Vercel

## 🏛️ Destaques da Arquitetura

Para demonstrar capacidade de desenhar sistemas escaláveis e de fácil manutenção, optei por não utilizar o padrão comum e acoplado de frameworks, mas sim uma **Clean Architecture Simplificada**.

*   **Desacoplamento e Injeção de Dependência:** O sistema utiliza `Controllers`, `Services` (Regras de Negócio) e `Repositories` (Acesso a Dados). O fluxo HTTP não conhece o banco de dados. As dependências são injetadas através de interfaces (`IService`, `IRepository`), permitindo fácil substituição de tecnologias (ex: trocar de Prisma para TypeORM) sem alterar o core da aplicação.
*   **Padrão DTO (Data Transfer Object):** Validação estrita de entrada e saída de dados nas rotas da API, garantindo segurança e contratos de API confiáveis.
*   **RBAC (Role-Based Access Control):** O sistema possui controle de acesso com perfis de `ADMIN` (escrita) e `CONSULTA` (apenas leitura), garantindo a segurança das informações.

## Decisões Técnicas de Alta Performance

*   **Direct Upload Architecture:** Para contornar as limitações de payload e timeouts (504 Gateway Time-out) comuns em ambientes Serverless (como a Vercel), implementei um padrão de **Upload Direto**. O arquivo (PDF, vídeo) é enviado do cliente (Browser) diretamente para o Supabase Storage. A API backend recebe apenas os metadados e a URL final. Isso garante performance excepcional, custo zero de banda no servidor e suporte a arquivos grandes.

## Estrutura do Projeto (Clean Architecture)

```text
app/api/
├── controller/   # Validação de requisições e respostas HTTP via DTOs
├── di/           # Composition Root: Injeção de Dependências
├── domain/       # Entidades e regras de negócio puras
├── dto/          # Contratos de dados
├── infra/        # Configurações externas (ex: Prisma Client)
├── repository/   # Camada de persistência de dados
├── routes/       # Mapeamento de endpoints RESTful
└── service/      # Casos de uso e orquestração de lógica
```

##  Próximos Passos (Evolução Contínua)

O sistema foi desenhado para evoluir. O roadmap futuro inclui:
*   **Busca Semântica com IA (RAG):** Utilizar *Embeddings* para permitir perguntas em linguagem natural diretamente aos PDFs documentados.
*   **Audit Trail:** Histórico completo de alterações (Event Sourcing) para rastreabilidade de quem mudou cada regra.
*   **Versionamento Real:** Recuperação e comparação de versões antigas de manuais e documentos.

---
*Este projeto demonstra minha capacidade de resolver problemas reais de negócios através de arquitetura de software sólida, código limpo e tecnologias modernas.*



This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
