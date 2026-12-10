# Graph Report - SlopBattle-back  (2026-12-10)

## Corpus Check
- 181 files · ~138,462 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 55 file(s) not represented in the graph (top: .scss 22, (none) 18, .graphql 8)

## Summary
- 1108 nodes · 2057 edges · 102 communities (78 shown, 24 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 70 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- cards/cards.service.ts
- package.json
- rarity/rarity.resolver.ts
- media/media.storage.ts
- resolvers/user-cards.resolver.ts
- types/type.resolver.ts
- categories/categories.service.ts
- package.json (2)
- docker-compose.yml
- tsconfig.json
- boosters/booster.resolver.ts
- GLOSSARY.md
- entities/booster-cards.entity.ts
- wizard/template.sh
- package.json (3)
- package.json (4)
- user/user.mapper.ts
- package.json (5)
- user/user.service.ts
- admin/admin.service.ts
- resolvers/admin-auth.resolver.ts
- resolvers/auth.resolver.ts
- user/user.service.ts (2)
- guards/gql-admin-auth.guard.ts
- auth/password.ts
- package.json (6)
- package.json (7)
- workflows/ci.yml
- admin/admin.service.ts (2)
- dto/booster-cards.inputs.ts
- auth/auth.controller.ts
- scripts/seed-rarities.ts
- workflows/ci.yml (2)
- dto/booster-rarity.inputs.ts
- inputs/auth.inputs.ts
- inputs/update-user-profile.input.ts
- package.json (8)
- workflows/ci.yml (3)
- workflows/ci.yml (4)
- oxlint.json
- rarity/rarity.entity.ts
- migrations/Migration20261118135632_BoosterRarity.ts
- agents/openai.yaml
- agents/openai.yaml (2)
- agents/openai.yaml (3)
- agents/openai.yaml (4)
- agents/openai.yaml (5)
- agents/openai.yaml (6)
- agents/openai.yaml (7)
- agents/openai.yaml (8)
- agents/openai.yaml (9)
- agents/openai.yaml (10)
- agents/openai.yaml (11)
- agents/openai.yaml (12)
- agents/openai.yaml (13)
- agents/openai.yaml (14)
- agents/openai.yaml (15)
- agents/openai.yaml (16)
- agents/openai.yaml (17)
- agents/openai.yaml (18)
- agents/openai.yaml (19)
- agents/openai.yaml (20)
- agents/openai.yaml (21)
- agents/openai.yaml (22)
- agents/openai.yaml (23)
- workflows/ci.yml (5)
- workflows/ci.yml (6)
- nest-cli.json
- agents/openai.yaml (24)
- agents/openai.yaml (25)
- agents/openai.yaml (26)
- scripts/hitl-loop.template.sh
- agents/openai.yaml (27)
- agents/openai.yaml (28)
- agents/openai.yaml (29)
- agents/openai.yaml (30)
- agents/openai.yaml (31)
- agents/openai.yaml (32)
- agents/openai.yaml (33)
- agents/openai.yaml (34)
- agents/openai.yaml (35)
- agents/openai.yaml (36)
- agents/openai.yaml (37)
- agents/openai.yaml (38)
- agents/openai.yaml (39)
- workflows/ci.yml (7)
- migrations/Migration20261009125025_Cards.ts
- migrations/Migration20261009134021_BaseEntity.ts
- migrations/Migration20261009141159_User.ts
- migrations/Migration20261027084149_Types_and_Categories.ts
- migrations/Migration20261027111115_UserUpdatedAt.ts
- migrations/Migration20261029100000_TypesCategoriesBaseEntity.ts
- migrations/Migration20261029110000_UserCards.ts
- migrations/Migration20261029140505_Admin.ts
- migrations/Migration20261118105340_Boosters.ts
- migrations/Migration20261118132800_Rarity.ts
- migrations/Migration20261118134116_CardRarity.ts
- migrations/Migration20261119145209_MediaStorage.ts
- scripts/block-dangerous-git.sh

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 47 edges
2. `@nestjs/graphql` - 45 edges
3. `Admin()` - 32 edges
4. `BaseEntity` - 28 edges
5. `User` - 27 edges
6. `Card` - 25 edges
7. `UserService` - 21 edges
8. `compilerOptions` - 20 edges
9. `BoosterService` - 19 edges
10. `scripts` - 18 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `hashPassword()`  [EXTRACTED]
  SlopBattle-back/src/scripts/create-admin.ts → SlopBattle-back/src/modules/auth/password.ts
- `Admin` --inherits--> `BaseEntity`  [EXTRACTED]
  SlopBattle-back/src/modules/admin/entities/admin.entity.ts → SlopBattle-back/src/modules/base.entity.ts
- `bootstrap()` --calls--> `uploadDir()`  [EXTRACTED]
  SlopBattle-back/src/main.ts → SlopBattle-back/src/modules/media/media.storage.ts
- `UserCardsEntity` --inherits--> `BaseEntity`  [EXTRACTED]
  SlopBattle-back/src/modules/user-cards/entities/user-cards.entity.ts → SlopBattle-back/src/modules/base.entity.ts
- `UserCardsEntity` --references--> `Card`  [EXTRACTED]
  SlopBattle-back/src/modules/user-cards/entities/user-cards.entity.ts → SlopBattle-back/src/modules/cards/card.entity.ts

## Import Cycles
- 2-file cycle: `SlopBattle-back/src/modules/cards/card.entity.ts -> SlopBattle-back/src/modules/rarity/rarity.entity.ts -> SlopBattle-back/src/modules/cards/card.entity.ts`

## Hyperedges (group relationships)
- **Booster drop model** — slopbattle_back_glossary_booster, slopbattle_back_glossary_taux_de_drop, slopbattle_back_glossary_rarete, slopbattle_back_glossary_carte [EXTRACTED 1.00]

## Communities (102 total, 24 thin omitted)

### Community 0 - "cards/cards.service.ts"
Cohesion: 0.08
Nodes (18): PlayerOrAdmin(), Card, CardResolver, CardsService, escapeLike(), MAX_PAGE_SIZE, orderBy, populate (+10 more)

### Community 1 - "package.json"
Cohesion: 0.06
Nodes (49): @nestjs/cli, @nestjs/mau, @nestjs/schematics, @nestjs/testing, source-map-support, supertest, ts-loader, ts-node (+41 more)

### Community 2 - "rarity/rarity.resolver.ts"
Cohesion: 0.06
Nodes (14): AuthModule, BoosterModule, CardsModule, CategoriesModule, GeneralModule, MediaModule, CreateRarityInput, UpdateRarityInput (+6 more)

### Community 3 - "media/media.storage.ts"
Cohesion: 0.08
Nodes (14): bootstrap(), UploadMediaInput, Media, MediaResolver, MediaService, MAX_MEDIA_SIZE, MEDIA_FORMATS, MEDIA_TYPES (+6 more)

### Community 4 - "resolvers/user-cards.resolver.ts"
Cohesion: 0.10
Nodes (9): @mikro-orm/nestjs, CurrentUser, UserCardsEntity, UpdateUserCardsInput, CardCollection, CollectionCard, UserCardsResolver, UserCardsService (+1 more)

### Community 5 - "types/type.resolver.ts"
Cohesion: 0.12
Nodes (6): Admin(), CreateCardTypeInput, UpdateCardTypeInput, CardTypeEntity, CardTypeResolver, TypesService

### Community 6 - "categories/categories.service.ts"
Cohesion: 0.12
Nodes (5): CategoriesService, CategoryEntity, CategoryResolver, CreateCategoryInput, UpdateCategoryInput

### Community 7 - "package.json (2)"
Cohesion: 0.07
Nodes (30): @apollo/server, class-transformer, @mikro-orm/cli, @nestjs/core, @nestjs/platform-express, passport, passport-google-oauth20, passport-local (+22 more)

### Community 8 - "docker-compose.yml"
Cohesion: 0.07
Nodes (27): build, depends_on, env_file, environment, ports, volumes, condition, environment (+19 more)

### Community 9 - "tsconfig.json"
Cohesion: 0.07
Nodes (25): compilerOptions, rootDir, exclude, extends, include, compilerOptions, allowSyntheticDefaultImports, declaration (+17 more)

### Community 10 - "boosters/booster.resolver.ts"
Cohesion: 0.14
Nodes (3): BoosterResolver, BoosterService, UpdateBoosterInput

### Community 11 - "GLOSSARY.md"
Cohesion: 0.15
Nodes (22): AGENTS.md agent skills config, Domain Docs guidance, Issue tracker: GitHub (gh CLI), Triage Labels mapping, Admin, Booster, Carte, Carte en vedette (+14 more)

### Community 12 - "entities/booster-cards.entity.ts"
Cohesion: 0.17
Nodes (3): BoosterCardsEntity, BoosterEntity, BoosterRarityEntity

### Community 13 - "wizard/template.sh"
Cohesion: 0.22
Nodes (18): ask(), ask_secret(), banner(), _clear(), _existing(), finish(), note(), open_url() (+10 more)

### Community 14 - "package.json (3)"
Cohesion: 0.31
Nodes (4): @mikro-orm/core, @mikro-orm/decorators, @nestjs/graphql, BaseEntity

### Community 15 - "package.json (4)"
Cohesion: 0.11
Nodes (18): scripts, admin:create, build, db:seed, deploy, format, lint, migration:generate (+10 more)

### Community 16 - "user/user.mapper.ts"
Cohesion: 0.18
Nodes (6): PublicUserModel, UserProfileModel, PublicUser, toProfile(), toPublic(), UserProfile

### Community 17 - "package.json (5)"
Cohesion: 0.24
Nodes (9): @nestjs/config, @nestjs/passport, passport-jwt, passport-jwt@^4.0.1, JWT_AUDIENCE, JWT_ISSUER, GoogleAuthGuard, AdminJwtPayload (+1 more)

### Community 18 - "user/user.service.ts"
Cohesion: 0.21
Nodes (3): JwtStrategy, UserResolver, UserService

### Community 19 - "admin/admin.service.ts"
Cohesion: 0.17
Nodes (4): @nestjs/common, AdminModule, AdminService, AdminJwtStrategy

### Community 20 - "resolvers/admin-auth.resolver.ts"
Cohesion: 0.22
Nodes (5): AdminModel, AdminAuthService, CurrentAdmin, AuthenticatedAdmin, AdminAuthResolver

### Community 21 - "resolvers/auth.resolver.ts"
Cohesion: 0.23
Nodes (4): AuthService, AuthPayload, CurrentUserModel, AuthResolver

### Community 23 - "guards/gql-admin-auth.guard.ts"
Cohesion: 0.17
Nodes (3): GqlAdminAuthGuard, GqlJwtAuthGuard, GqlPlayerOrAdminAuthGuard

### Community 24 - "auth/password.ts"
Cohesion: 0.24
Nodes (10): @nestjs/jwt, @nestjs/jwt@^12.0.2, AdminJwtPayload, ADMIN_JWT_AUDIENCE, ADMIN_JWT_EXPIRES_IN, GoogleProfile, JwtPayload, deriveKey() (+2 more)

### Community 25 - "package.json (6)"
Cohesion: 0.16
Nodes (7): @as-integrations/express5, @nestjs/apollo, @as-integrations/express5@^1.1.2, @nestjs/apollo@^14.0.3, AppModule, AppResolver, AppService

### Community 26 - "package.json (7)"
Cohesion: 0.15
Nodes (3): class-validator, class-validator@^0.15.1, CreateBoosterInput

### Community 27 - "workflows/ci.yml"
Cohesion: 0.18
Nodes (11): with, cache, cache-from, cache-to, context, node-version, password, push (+3 more)

### Community 31 - "scripts/seed-rarities.ts"
Cohesion: 0.33
Nodes (5): @mikro-orm/postgresql, @mikro-orm/postgresql@^7.2.4, config, main(), RARITIES

### Community 32 - "workflows/ci.yml (2)"
Cohesion: 0.22
Nodes (8): name, runs-on, jobs, ci, name, on, pull_request, push

### Community 36 - "package.json (8)"
Cohesion: 0.29
Nodes (6): jest, ts-jest, config, { config: tsconfig }, jest@^30.0.0, ts-jest@^29.2.5

### Community 37 - "workflows/ci.yml (3)"
Cohesion: 0.33
Nodes (7): steps, steps, steps, if, name, run, uses

### Community 38 - "workflows/ci.yml (4)"
Cohesion: 0.29
Nodes (7): CHANNEL, PUBLISH, env, name, needs, runs-on, image

### Community 39 - "oxlint.json"
Cohesion: 0.29
Nodes (6): env, node, rules, @typescript-eslint/no-explicit-any, @typescript-eslint/no-floating-promises, $schema

### Community 41 - "migrations/Migration20261118135632_BoosterRarity.ts"
Cohesion: 0.33
Nodes (3): @mikro-orm/migrations, @mikro-orm/migrations@^7.2.4, Migration20261118135632_BoosterRarity

### Community 42 - "agents/openai.yaml"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 43 - "agents/openai.yaml (2)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 44 - "agents/openai.yaml (3)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 45 - "agents/openai.yaml (4)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 46 - "agents/openai.yaml (5)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 47 - "agents/openai.yaml (6)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 48 - "agents/openai.yaml (7)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 49 - "agents/openai.yaml (8)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 50 - "agents/openai.yaml (9)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 51 - "agents/openai.yaml (10)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 52 - "agents/openai.yaml (11)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 53 - "agents/openai.yaml (12)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 54 - "agents/openai.yaml (13)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 55 - "agents/openai.yaml (14)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 56 - "agents/openai.yaml (15)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 57 - "agents/openai.yaml (16)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 58 - "agents/openai.yaml (17)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 59 - "agents/openai.yaml (18)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 60 - "agents/openai.yaml (19)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 61 - "agents/openai.yaml (20)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 62 - "agents/openai.yaml (21)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 63 - "agents/openai.yaml (22)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 64 - "agents/openai.yaml (23)"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 65 - "workflows/ci.yml (5)"
Cohesion: 0.33
Nodes (6): concurrency, if, name, needs, runs-on, deploy

### Community 66 - "workflows/ci.yml (6)"
Cohesion: 0.33
Nodes (6): CF_ACCESS_CLIENT_ID, CF_ACCESS_CLIENT_SECRET, PORTAINER_API_KEY, PORTAINER_URL, STACK_ID, env

### Community 67 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 69 - "agents/openai.yaml (24)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 70 - "agents/openai.yaml (25)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 71 - "agents/openai.yaml (26)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 72 - "scripts/hitl-loop.template.sh"
Cohesion: 0.83
Nodes (3): capture(), hitl-loop.template.sh script, step()

### Community 73 - "agents/openai.yaml (27)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 74 - "agents/openai.yaml (28)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 75 - "agents/openai.yaml (29)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 76 - "agents/openai.yaml (30)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 77 - "agents/openai.yaml (31)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 78 - "agents/openai.yaml (32)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 79 - "agents/openai.yaml (33)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 80 - "agents/openai.yaml (34)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 81 - "agents/openai.yaml (35)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 82 - "agents/openai.yaml (36)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 83 - "agents/openai.yaml (37)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 84 - "agents/openai.yaml (38)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 85 - "agents/openai.yaml (39)"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 86 - "workflows/ci.yml (7)"
Cohesion: 0.50
Nodes (4): permissions, permissions, contents, packages

## Knowledge Gaps
- **5 isolated node(s):** `NestJS + GraphQL (Apollo code-first) + MikroORM + PostgreSQL stack`, `TITLE_ASC`, `NEWEST`, `RARITY_DESC`, `TITLE_DESC`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 433 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `admin/admin.service.ts` to `cards/cards.service.ts`, `package.json`, `rarity/rarity.resolver.ts`, `media/media.storage.ts`, `resolvers/user-cards.resolver.ts`, `types/type.resolver.ts`, `categories/categories.service.ts`, `package.json (2)`, `entities/booster-cards.entity.ts`, `package.json (5)`, `user/user.service.ts`, `resolvers/admin-auth.resolver.ts`, `resolvers/auth.resolver.ts`, `guards/gql-admin-auth.guard.ts`, `auth/password.ts`, `package.json (6)`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **What connects `NestJS + GraphQL (Apollo code-first) + MikroORM + PostgreSQL stack`, `TITLE_ASC`, `NEWEST` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cards/cards.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08051948051948052 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/graphql` connect `package.json (3)` to `cards/cards.service.ts`, `package.json`, `rarity/rarity.resolver.ts`, `media/media.storage.ts`, `resolvers/user-cards.resolver.ts`, `types/type.resolver.ts`, `categories/categories.service.ts`, `package.json (2)`, `entities/booster-cards.entity.ts`, `user/user.mapper.ts`, `user/user.service.ts`, `resolvers/admin-auth.resolver.ts`, `resolvers/auth.resolver.ts`, `guards/gql-admin-auth.guard.ts`, `package.json (6)`, `package.json (7)`, `dto/booster-cards.inputs.ts`, `dto/booster-rarity.inputs.ts`, `inputs/auth.inputs.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0563265306122449 - nodes in this community are weakly interconnected._
- **Why does `@mikro-orm/migrations` connect `migrations/Migration20261118135632_BoosterRarity.ts` to `migrations/Migration20261118132800_Rarity.ts`, `package.json`, `migrations/Migration20261118134116_CardRarity.ts`, `migrations/Migration20261119145209_MediaStorage.ts`, `scripts/seed-rarities.ts`, `migrations/Migration20261009125025_Cards.ts`, `migrations/Migration20261009134021_BaseEntity.ts`, `migrations/Migration20261009141159_User.ts`, `migrations/Migration20261027084149_Types_and_Categories.ts`, `migrations/Migration20261027111115_UserUpdatedAt.ts`, `migrations/Migration20261029100000_TypesCategoriesBaseEntity.ts`, `migrations/Migration20261029110000_UserCards.ts`, `migrations/Migration20261029140505_Admin.ts`, `migrations/Migration20261118105340_Boosters.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `rarity/rarity.resolver.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06207482993197279 - nodes in this community are weakly interconnected._