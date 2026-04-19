# Mapa preciso del proyecto AgentWixAPI para agentes

## Propósito

Este documento mapea con precisión cada archivo del proyecto AgentWixAPI, sus funciones principales y dónde tocar para cada operación concreta. Cualquier agente puede encontrar rápidamente qué archivo modificar para cualquier tarea específica sin explorar el filesystem.

## Estructura raíz

```
AgentWixAPI/
├── README.md ← descripción general y estado actual
├── tasks.md ← lista de tareas pendientes/completadas
├── spec-wix-agent.md ← spec obligatoria del agente Wix
├── structure-plan.md ← estructura objetivo del proyecto
├── src/
│   ├── domains/ ← dominios de la API Wix
│   │   └── catalog/ ← operaciones del catálogo
│   │       ├── catalog-core.js ← **CONSULTA CATALOGO V1**
│   │       │   ├── queryProductsV1() ← consulta paginada a Wix
│   │       │   ├── getCatalogSample() ← muestra 5 productos
│   │       │   └── getAllProductsV1() ← recupera TODO el catálogo
│   │       ├── v1/
│   │       │   └── catalog-export-v1.js ← **EXPORTA SNAPSHOT**
│   │       │       └── exportCatalogV1() ← ejecuta paginación y guarda JSON
│   │       └── diagnostics/
│   │           └── get-catalog-version.js ← prueba de permisos API
│   └── data/
│       └── snapshots/
│           └── catalog/
│               └── latest.json ← **SNAPSHOT CANÓNICO DEL CATÁLOGO**
```

## Funciones críticas por dominio

### Catálogo (V1 confirmado)

| Operación | Archivo | Función | Qué hace |
|-----------|---------|---------|----------|
| Consulta productos | `src/domains/catalog/catalog-core.js` | `queryProductsV1({limit,offset,includeHiddenProducts})` | POST a `stores-reader/v1/products/query` |
| Muestra catálogo | `src/domains/catalog/catalog-core.js` | `getCatalogSample()` | 5 productos de prueba |
| Catálogo completo | `src/domains/catalog/catalog-core.js` | `getAllProductsV1({includeHiddenProducts})` | Paginación hasta completar |
| Export snapshot | `src/domains/catalog/v1/catalog-export-v1.js` | `exportCatalogV1()` | Paginación + JSON a `latest.json` |
| Diagnóstico API | `src/domains/catalog/diagnostics/get-catalog-version.js` | main() | GET `stores/v3/provision/version` |

### Configuración

| Archivo | Propósito | Variables clave |
|---------|-----------|-----------------|
| `.env` | Credenciales | `wixapi`, `WIX_SITE_ID=9f84a120-97e7-4bed-8015-cfe006d50209` |

### Tareas

| Archivo | Estado | Próximas |
|---------|--------|----------|
| `tasks.md` | Lista completa de milestones | Agregar "[x] Snapshot catálogo V1 verificado" |

## Reglas para agentes

1. **Siempre** modificar `src/domains/catalog/catalog-core.js` para cambios en la consulta Wix
2. **Siempre** modificar `src/domains/catalog/v1/catalog-export-v1.js` para cambios en export
3. **Siempre** escribir snapshots en `src/data/snapshots/catalog/latest.json`
4. **Ejecutar** con `cd ~/Documents/MiCodigoLocal/AgentWixAPI && node src/domains/catalog/v1/catalog-export-v1.js`
5. **Verificar** con `cat src/data/snapshots/catalog/latest.json | jq '.totalResults, .count, .includeHiddenProducts'`
6. **Actualizar tasks.md** marcando completado

## Estado actual (19/04/2026)

✅ Snapshot Catalog V1 funcionando con 943 productos (visibles + ocultos)
✅ `includeHiddenProducts=true` confirmado en ejecución
✅ Snapshot persistido en `latest.json`

## Próximos dominios a implementar

Según `spec-wix-agent.md`: media-manager, carts, checkout, orders → crear `src/domains/media-manager/`, etc.

---

*Documento autogenerado por agente principal. Actualizar al añadir nuevos archivos.*