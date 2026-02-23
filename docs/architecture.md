# Arquitectura técnica

## Stack base
- **Frontend:** Angular 20 (standalone, routing, SCSS) empaquetado como PWA con Service Worker (`@angular/pwa`).  
- **Backend:** Strapi 5 sobre Node 20.19.5, expuesto vía REST + GraphQL (plugin).  
- **Base de datos:** PostgreSQL 15 (managed).  
- **Cache / jobs:** Redis + BullMQ.  
- **Infra sugerida:** contenedores Docker desplegados en Kubernetes ligero (Fly.io, Render, Railway o AWS EKS Fargate). CDN para assets y avatares.

## Servicios
| Servicio          | Descripción                                                                  |
|-------------------|------------------------------------------------------------------------------|
| `frontend`        | Angular 20; entrega SSR opcional y PWA.                                      |
| `cms`             | API Strapi 5; define modelos, reglas legales, ingestión de datos.            |
| `etl` (futuro)    | Workers Node para importar convocatorias y resultados desde feeds externos.  |
| `realtime`        | Canal WebSocket/SignalR para live scoring y notificaciones.                  |
| `payments`        | Webhooks Stripe y Wompi + reconciliación en `transactions`.                  |

## Integraciones
- **Stripe:** suscripción anual, boosters premium, venta de ligas corporativas (USD).  
- **Wompi:** pagos regionales (COP).  
- **Proveedores de datos:** API públicas/privadas (Opta, Sofascore, open-data FIFA).  
- **Notificaciones:** Firebase Cloud Messaging para PWA, email transaccional vía Resend/Sendgrid.

## Seguridad
- JWT rotatorios (Strapi).  
- Rate limiting per IP/API key.  
- Sanitización estricta de datos importados.  
- Backups automáticos de PostgreSQL + storage de assets.  
- Cumplimiento GDPR/LGPD (opt-out, borrado de cuenta, registro de consentimiento).

## Observabilidad
- Logs centralizados (Datadog/ELK).  
- Métricas (Prometheus + Grafana).  
- Alertas para jobs ETL, pagos, y latencia API.  
- Synthetic monitoring para endpoints críticos (`/predictions`, `/rankings`, `/payments/webhook`).
