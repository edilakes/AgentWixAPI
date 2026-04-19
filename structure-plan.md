# Estructura objetivo del agente Wix

Raiz operativa del workspace: `~/Documents/MiCodigoLocal`
Aplicacion concreta: `~/Documents/MiCodigoLocal/AgentWixAPI`

## Estructura prevista
```text
AgentWixAPI/
├── tasks.md
├── spec-wix-agent.md
├── structure-plan.md
├── package.json
├── tsconfig.json
├── .env.example
├── README.md
├── docs/
│   ├── wix-api-map.md
│   ├── permissions-scopes.md
│   ├── sync-rules.md
│   └── runbooks.md
├── src/
│   ├── core/
│   │   ├── config/
│   │   ├── auth/
│   │   ├── context/
│   │   ├── http/
│   │   ├── pagination/
│   │   ├── errors/
│   │   └── logging/
│   ├── domains/
│   │   ├── sites/
│   │   ├── catalog/
│   │   ├── products/
│   │   ├── variants/
│   │   ├── collections/
│   │   ├── product-media/
│   │   ├── media-manager/
│   │   ├── media-folders/
│   │   ├── media-files/
│   │   ├── carts/
│   │   ├── checkout/
│   │   ├── orders/
│   │   ├── fulfillment/
│   │   ├── discounts/
│   │   └── cms/
│   ├── sync/
│   │   ├── catalog/
│   │   ├── media/
│   │   └── webhooks/
│   ├── agent/
│   └── cli/
├── data/
│   ├── snapshots/
│   │   ├── catalog/
│   │   ├── media/
│   │   └── commerce/
│   ├── mappings/
│   ├── plans/
│   ├── reports/
│   └── cache/
└── tests/
```

## Criterios de coherencia con la documentación oficial Wix
- Distinguir operaciones account-level y site-level por dominio.
- Tratar Media Manager como dominio propio y separarlo en carpetas y ficheros.
- Mantener Sites discovery como dominio diferenciado del catalogo.
- Diagnosticar 403 por permisos, ownership o cabecera incorrecta.
