# tasks

## Espejo local y backup
- [x] Diseñar politica general para trabajar en local y hacer espejo automatico a OneDrive
- [x] Definir riesgos, exclusiones y flujo operativo estandar para cualquier proyecto
- [x] Implementar script base de backup espejo con rsync
- [x] Implementar ejemplo de job launchd para macOS
- [x] Documentar instalacion, uso y verificaciones
- [x] Crear raiz local fija en ~/Documents/MiCodigoLocal
- [x] Copiar AgentWixAPI completo a MiCodigoLocal/AgentWixAPI
- [x] Ajustar el mirror para que use MiCodigoLocal como origen por defecto
- [x] Crear plantilla launchd alineada con MiCodigoLocal
- [x] Configurar politica equilibrada de sincronizacion cada 15 minutos
- [x] Endurecer el mirror con timeout, lock y exclusiones mas seguras
- [x] Limpiar lock residual fuera del terminal bloqueado
- [x] Reintentar prueba de sincronizacion local -> OneDrive usando la nueva raiz
- [x] Ajustar el mirror a modo conservador sin delete para evitar conflictos con OneDrive

## Agente gestor integral Wix
- [x] Definir spec obligatoria del agente integral Wix para tienda
- [x] Elegir stack base y justificarlo
- [x] Mapear dominios de la API Wix: auth, catalog, collections, variants, media, orders, carts, checkout, fulfillment, discounts, cms
- [x] Diseñar arquitectura modular del agente
- [x] Revisar documentación oficial Wix y validar coherencia del plan
- [x] Crear esqueleto del proyecto en local
- [ ] Implementar cliente base autenticado para Wix
- [x] Implementar discovery y snapshot del catalogo
- [ ] Implementar discovery y snapshot del media manager
- [ ] Diseñar sync local-remoto de media con dry-run
- [ ] Implementar operaciones CRUD por dominio
- [ ] Preparar CLI de usuario simple
- [ ] Documentar runbooks y permisos/scopes

