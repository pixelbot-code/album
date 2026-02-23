# Modelo de monetización

## Productos
1. **Suscripción anual "Reto Pro"**  
   - Beneficios: boosters ilimitados, estadísticas premium, insignias exclusivas, ligas corporativas básicas.  
   - Precio referencia: USD 19 / año (Stripe) – equivalente local vía Wompi.  
2. **Boosters on-demand**  
   - Microtransacciones desde USD 0.99.  
   - Limitados por jornada para evitar pay-to-win extremo.  
3. **Ligas privadas corporativas**  
   - Planes desde USD 499 por torneo.  
   - Incluye branding personalizado, reportes descargables, soporte dedicado y métricas de engagement.  
4. **Avatares estilizados y packs coleccionables**  
   - Estilos cartoon/low-poly exclusivos, temporadas limitadas.  
5. **Retos patrocinados / ads nativos**  
   - Integración discreta (sin logos oficiales de selecciones) para marcas.  
6. **Licencias B2B** (largo plazo)  
   - API de rankings y widgets para medios deportivos.

## Pagos & conciliación
- **Stripe** → USD, EUR, global.  
- **Wompi** → COP, PSE, tarjetas locales.  
- `transactions` en Strapi almacena: proveedor, producto, monto, estado, metadatos (ID de pago).  
- Webhooks aseguran consistencia (suscripciones activas, reintentos).  
- Soporte para descuentos/códigos corporativos.

## KPIs
- Conversión suscripción (%).  
- ARPPU (Average Revenue Per Paid User).  
- CAC vs LTV.  
- Empresas activas (ligas corporativas).  
- Ingresos por boosters / mes.  
- % de churn mensual.  
- Net Revenue Retention.  

## Estrategia de precios
- Early adopters (Colombia): descuentos 40% + referidos.  
- LATAM: bundles por torneo + pay-per-league corporate.  
- Global: precio estándar + add-ons de data avanzada.  
- Ajuste dinámico según torneo (Mundial vs liga local).  

## Riesgos & mitigaciones
- **Regulatorio:** mantenerlo como juego de habilidad (sin cash-out). ToS deja claro que no es apuesta.  
- **Fraude pagos:** 3DS + validaciones en backend (Stripe Radar).  
- **Abuso boosters:** límites diarios y monitoreo.  
- **Dependencia torneo:** diversificar rápidamente a Champions/Copa América.
