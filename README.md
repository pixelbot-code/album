# EL RETO MUNDIAL

Plataforma independiente de predicción + fantasy híbrido para torneos de fútbol globales. Diseñada como PWA en Angular 20 con backend Strapi 5 y PostgreSQL, lista para escalar de Colombia a LATAM y al resto del mundo, cumpliendo lineamientos legales sobre marcas y derecho de imagen.

---
## 1. Identidad y posicionamiento
- **Nombre:** EL RETO MUNDIAL  
- **Tagline:** "Predice, arma tu equipo y domina cada torneo"  
- **Personalidad:** competitiva, moderna, comunitaria, transparente.  
- **Estética:** paleta propia (verde lima + violeta + grafito), tipografías geométricas, gráficos vectoriales.  
- **Narrativa:** comunidad independiente de fans que compiten con datos y estrategia, sin afiliaciones oficiales.

## 2. Propuesta de valor
1. **Híbrido Fantasy + Predicción:** mezcla pronósticos de resultados con mecánicas de fantasy ligero (alineaciones ideales, boosters basados en jugadores).  
2. **Ranking multinivel:** global, regional y ligas privadas/corporativas con métricas live.  
3. **Avatares estilizados originales:** cada convocado tiene una versión artística única (cartoon/low-poly) con disclaimer de no oficialidad.  
4. **Modelo legalmente seguro:** sin logos oficiales ni identidad FIFA. Uso factual de nombres y datos públicos.  
5. **Monetización y escalabilidad:** suscripción anual, microtransacciones y paquetes corporate-ready.  
6. **Preparada para inversión externa:** métricas, roadmap y arquitectura documentadas para due diligence.

## 3. Experiencia de usuario (PWA)
1. **Onboarding expres:** país, idioma, club favorito, rol (fan/corporativo).  
2. **Home dinámica:** próximos partidos, alertas fantasy, boosters disponibles, ranking actual.  
3. **Predicción rápida:** formulario con cuotas, sliders, boosters y confirmación.  
4. **Fantasy ligero:** selección de "jugadores clave" (máx. 3) por jornada, usando avatares estilizados. Impactan bonos en puntos.  
5. **Ligas privadas/corporativas:** creación, branding custom, reglas específicas.  
6. **Marketplace:** boosters, packs de avatares, pases premium (suscripción anual).  
7. **Perfil & progresión:** historial, insignias, logros empresariales (para hosts corporativos).  
8. **Notificaciones push:** cierres, resultados, retos flash.  
9. **Panel corporate host:** dashboard con métricas de participación, herramientas de comunicación y soporte dedicado.

## 4. Sistema matemático competitivo
- **Predicción base:**  
  - Resultado exacto: 10 pts × factor partido.  
  - Ganador correcto: 5 pts.  
  - Diferencia correcta: 3 pts.  
- **Fantasy Boost:** jugadores escogidos aportan bonos según rendimiento real (datos open-data).  
- **Multiplicadores de importancia:** fase grupos (1×), cuartos (1.5×), final (2×).  
- **Bonos estratégicos:** predicción temprana, racha, uso acertado de boosters.  
- **Penalizaciones suaves:** inactividad y predicción tardía.  
- **Algoritmo antifraude:** límites por IP, verificación de horarios, logs Strapi.

## 5. Rankings
- **Global:** leaderboard general por torneo y ranking histórico ponderado.  
- **Regional:** filtrado por país/idioma, adaptable a LATAM y expansión global.  
- **Privado:** ligas personales.  
- **Corporativo:** cuadros personalizados con branding, métricas de engagement, exportables (CSV).  
- **Live ticker:** actualización durante partidos para retención.

## 6. Monetización escalable
1. **Suscripción anual "Reto Pro" (USD 19 / COP equivalente vía Wompi):** boosters extra, estadísticas premium, insignias exclusivas, acceso anticipado a torneos.  
2. **Microtransacciones:** boosters individuales, packs de avatares.  
3. **Ligas privadas corporativas:** plan SaaS (USD 499+/temporada) con branding propio, soporte dedicado, informes.  
4. **Marketplace de retos patrocinados:** anuncios nativos sin logos oficiales.  
5. **Merch/colaboraciones digitales:** drops de arte temático con creadores aliados.  
6. **Preparación para inversión:** métricas CLTV, CAC, MRR claros; estados financieros listos para due diligence.

## 7. Arquitectura técnica
- **Frontend:** Angular 20, SSR opcional, NgRx/Signals para estado, PWA con Service Workers.  
- **Backend:** Strapi 5 + Node, GraphQL/REST, plugins para autenticación, RBAC, webhooks.  
- **DB:** PostgreSQL 15 (managed), Redis para cache/sesiones, BullMQ para colas.  
- **Infra:** Contenedores Docker → Kubernetes/Railway/Fly. CDN para assets y avatares.  
- **Integraciones:** Stripe (USD) + Wompi (COP). Data providers fútbol vía ETL workers.  
- **Observabilidad:** logs centralizados, alertas (Grafana/Datadog).  
- **Security:** JWT rotatorios, rate limiting, backups automáticos, cumplimiento GDPR/LGPD.

## 8. Modelo de datos (simplificado)
- **countries(id, name, fifa_code, region)**  
- **tournaments(id, name, year, scope)**  
- **squads(id, tournament_id, country_id, coach, updated_at)**  
- **players(id, squad_id, full_name, nickname, position, birthdate, club, stats_json)**  
- **player_avatars(id, player_id, style, asset_url, license_note, disclaimer_flag)**  
- **matches(id, tournament_id, stage, home_country_id, away_country_id, start_time, odds_json)**  
- **fantasy_rosters(id, user_id, match_id, picks JSON)**  
- **predictions(id, user_id, match_id, predicted_home, predicted_away, booster_id, points_awarded)**  
- **boosters(id, name, multiplier, constraints)**  
- **leagues(id, owner_id, type, branding_json, join_code, corporate_flag)**  
- **league_members(id, league_id, user_id, role, invited_by)**  
- **rankings(id, user_id, tournament_id, scope, scope_ref_id, points, rank_position)**  
- **transactions(id, user_id, type, product_id, amount, currency, provider, status)**  
- **disclaimers(id, content, locale, active_from)**

## 9. Estructura Angular modular
```
app/
 ├── core/ (auth, api, guards)
 ├── shared/ (ui-kit, pipes, directives)
 ├── data-access/ (GraphQL/REST clients, state)
 ├── features/
 │    ├── home
 │    ├── predictions
 │    ├── fantasy
 │    ├── boosters
 │    ├── leagues
 │    ├── rankings
 │    ├── marketplace
 │    ├── profile
 │    └── corporate
 ├── layouts/
 ├── pwa/
 └── app.config.ts
```
Cada feature lazy-loaded, reutiliza componentes del kit compartido.

## 10. Boosters y mecánicas premium
- **Boosters básicos:** Doble Punto, Blindaje (evita penalización), Predict Lock (bloquea marcador rival).  
- **Boosters fantasy:** Capitán x2 para jugador, Full Squad (sumar tercer pick adicional).  
- **Mecánicas premium:** Retos flash, cartas legendarias (sin fotos reales), pases de temporada, logros corporativos.  
- **Suministro equilibrado:** recargas semanales para jugadores gratuitos, compras opcionales para power users.

## 11. Roadmap
| Fase | Periodo | Entregables |
|------|---------|-------------|
|0. Fundamentos|Q1 2025|Branding, research legal, PoC Strapi + Angular|
|1. MVP Mundial|Q2 2025|Predicciones + ranking global, onboarding, Stripe|
|2. Fantasy & Ligas|Q3 2025|Fantasy híbrido, ligas privadas, Wompi|
|3. Avatares & Marketplace|Q4 2025|Generador de avatares, boosters premium, suscripción anual|
|4. Corporate & Escala|Q1 2026|Panel corporativo, analytics, infraestructura multi-región|
|5. Go-Live Mundial 2026|Q2 2026|Campañas LATAM, soporte 24/7|
|6. Post Mundial|Q3 2026+|Champions/Copa América, programas de retención|

## 12. Estrategia de lanzamiento regional
- **Colombia (beta):** alianzas con comunidades, universidades, empresas para ligas corporativas piloto.  
- **LATAM:** referidos, influencers independientes, medios digitales sin relación oficial.  
- **Global:** localización EN/PT, campañas con creadores de data analytics y eSports.  
- **Corporate:** paquetes B2B, SLA, soporte dedicado, casos de éxito documentados.

## 13. Retención post-Mundial
- Extensión inmediata a Champions/Copa América.  
- Retos semanales, eventos temáticos, torneos express.  
- Integraciones con fantasy partners, gamificación de contenido histórico.  
- Programas VIP corporativos y comunidades premium en Discord/Slack.

## 14. Proyección financiera (año 1)
- **Usuarios registrados:** 150k  
- **Activos mensuales:** 30k  
- **Conversión suscripción anual:** 8% (USD 19) → USD 456k ARR  
- **Microtransacciones & boosters:** USD 150k  
- **Corporativo (100 ligas × USD 499):** USD 49.9k  
- **Patrocinios/retos:** USD 40k  
- **Total ingresos estimados:** ~USD 696k  
- **Costos:** Equipo 300k, infra+datos 80k, marketing 120k, legal/admin 50k → margen positivo moderado.  
- Escenario optimista (250k usuarios, 12% conversión, 200 ligas) → ingresos >USD 1.1M.

## 15. Estrategia legal
- Uso de nombres reales como datos públicos (hechos no sujetos a copyright).  
- Prohibido usar logos, escudos, uniformes, tipografías oficiales o marcas registradas (FIFA, federaciones).  
- Avatares estilizados originales (cartoon/low-poly) creados internamente o mediante prompts con licencia comercial; nunca fotos.  
- Contratos con ilustradores/IA vendors asegurando cesión de derechos.  
- Revisar normativas de juego/apuestas en cada jurisdicción; posicionarlo como juego de habilidad sin payout.  
- **Disclaimer base:**  
  > "EL RETO MUNDIAL es una plataforma independiente de entretenimiento deportivo. No está afiliada ni patrocinada por FIFA, federaciones nacionales ni otras organizaciones oficiales. Los nombres de jugadores se utilizan únicamente con fines informativos. Los avatares mostrados son representaciones artísticas originales y no constituyen retratos oficiales."

## 16. Preparación para inversión externa
- **Data room mínimo:** deck, proyección financiera, métricas cohorte, acuerdos legales/propiedad intelectual, arquitectura detallada.  
- **KPIs clave:** CAC, LTV, ARPU, churn semanal, MRR por corporativo.  
- **Gobernanza:** tablero con advisors, compliance KYC/AML para Wompi/Stripe, contratos con proveedores de data.  
- **Plan de uso de fondos:** crecimiento LATAM, marketing, ampliación equipo de datos, expansión fantasy avanzada.

## 17. Próximos pasos técnicos ("mantequilla")
1. Inicializar proyecto Angular 20 (PWA + configs base).  
2. Inicializar Strapi 5 con PostgreSQL y definir modelos iniciales.  
3. Configurar monorepo simple (`frontend/`, `cms/`, `infrastructure/`).  
4. Añadir documentación en `/docs` (productos, legales, tech).  
5. Configurar CI básico (GitHub Actions) y entornos (dev/staging).  
6. Integrar Stripe sandbox y Wompi sandbox.  
7. Crear prototipo de generador de avatares estilizados (pipeline prompts + revisión humana).  
8. Preparar script de ingesta de convocatorias/datos públicos.

## 18. Setup actual (Angular 20 + Strapi 5 + Node 20.19.5)
- `frontend/`: generado con Angular CLI 20, standalone + routing + SCSS + PWA (`@angular/pwa`).  
- `cms/`: creado con Strapi 5 (TypeScript), apuntando a PostgreSQL (configurable vía `.env`).  
- **Node requerido para CMS:** 20.19.5. Se instaló localmente bajo `.tools/node-v20.19.5-linux-x64`.  
- **Scripts sugeridos:**  
  ```bash
  # Frontend
  cd frontend
  npm install
  npm run start

  # Backend (usa la versión de Node 20.19.5)
  export PATH="$(pwd)/../.tools/node-v20.19.5-linux-x64/bin:$PATH"
  cd cms
  npm install
  npm run develop
  ```
- Próximos pasos: conectar Strapi con PostgreSQL gestionado, definir esquemas iniciales y automatizar ingestión de datos.

---

Este documento sirve como base estratégica y técnica. Próximo commit: scaffolding de proyectos (Angular + Strapi) y setup inicial de infraestructura/documentación.
