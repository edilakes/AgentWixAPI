# Spec obligatoria - Agente gestor integral Wix

## Objetivo
Construir un agente local capaz de operar de forma segura y usable sobre una tienda Wix completa, cubriendo discovery, lectura, sincronizacion, CRUD y automatizacion sobre los dominios principales de la API de Wix relevantes para una web tienda.

## Decision de stack
Se adopta Node.js + TypeScript + CLI como nucleo del proyecto.

### Justificacion
- Wix dispone de JavaScript SDK y cliente oficial para entornos self-hosted y headless.
- La documentacion oficial orienta la creacion del cliente y modulos sobre `@wix/sdk` y paquetes npm por dominio.
- Para operaciones admin con API key y para escenarios headless/autenticados, el camino mejor soportado es JavaScript/TypeScript.
- Para el usuario final, una CLI es mas simple de adoptar primero y permite despues montar panel web sobre el mismo nucleo.

## Alcance funcional
El agente debe ser capaz de:
- autenticar contra Wix para operaciones admin y operativas;
- descubrir y exportar el catalogo actual de la tienda;
- gestionar productos, variantes, colecciones y media asociada a producto;
- gestionar Media Manager a nivel de carpetas y ficheros;
- sincronizar una carpeta local con Media Manager con modo dry-run;
- consultar y operar sobre dominios eCommerce adicionales: carts, checkout, orders, fulfillment, discounts;
- mantener snapshots locales, diffs y trazabilidad.

## Dominios de la API a cubrir
- auth y contextos account/site
- stores catalog
- products
- variants
- collections
- product media
- media manager
- media folders
- media files
- carts
- checkout
- orders
- fulfillment
- discounts
- cms/content si aplica a contenido de tienda y recursos editoriales
- webhooks/eventos para sincronizacion incremental

## Arquitectura objetivo
```text
src/
  core/
    config/
    auth/
    context/
    http/
    pagination/
    errors/
    logging/
  domains/
    sites/
    catalog/
    products/
    variants/
    collections/
    product-media/
    media-manager/
    media-folders/
    media-files/
    carts/
    checkout/
    orders/
    fulfillment/
    discounts/
    cms/
  sync/
    catalog/
    media/
    webhooks/
  agent/
  cli/
```

## Reglas del agente
- Toda operacion destructiva requiere modo plan o confirmacion.
- Toda sincronizacion local-remoto empieza por inventario, diff y plan.
- Los borrados remotos nunca se activan por defecto.
- Todo dominio debe exponer list/get/create/update/delete cuando la API lo permita.
- Toda respuesta relevante debe poder guardarse en snapshot local.
- Se deben soportar paginacion, rate limiting, retry y logs estructurados.
- Cada dominio debe declarar si opera con contexto account-level o site-level.
- Los errores 403 deben diagnosticarse explicitamente indicando permisos, ownership o cabecera incorrecta.

## Entregables por fases
### Fase 1
- estructura base del proyecto
- config
- cliente Wix autenticado
- health-check

### Fase 2
- discovery de catalogo
- snapshot de productos, variantes, colecciones y media de producto

### Fase 3
- discovery de Media Manager
- snapshot de carpetas y ficheros remotos
- manifiesto local de carpeta multimedia

### Fase 4
- CRUD de catalogo por dominios
- CRUD de media manager
- diff y dry-run

### Fase 5
- carts
- checkout
- orders
- fulfillment
- discounts

### Fase 6
- comandos compuestos de agente
- automatizacion por eventos
- runbooks operativos

## Interfaz de usuario prevista
CLI primero, orientada a comandos claros del tipo:
- wix-agent auth status
- wix-agent catalog pull
- wix-agent catalog diff
- wix-agent product update
- wix-agent media scan ./media
- wix-agent media sync ./media --dry-run
- wix-agent orders list

## Estructura de datos local prevista
```text
data/
  snapshots/
    catalog/
    media/
    commerce/
  mappings/
  plans/
  reports/
  cache/
```

## Documentacion requerida
- mapa de API y dominios
- permisos y scopes
- variables de entorno
- runbooks de uso
- seguridad y limites
- estrategia de sincronizacion multimedia

## Nota
La meta no es solo consumir endpoints sueltos, sino construir una base estable para un agente capaz de ejecutar tareas operativas reales sobre una tienda Wix completa.
