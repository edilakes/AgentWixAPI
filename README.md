# AgentWixAPI

AgentWixAPI is the base project for controlling and automating Wix workflows from a maintainable codebase. The first milestone is to define the project structure, document the operating model, and prepare the repository for a clean implementation phase.

## Purpose

- Build a project that can interact with Wix through a controlled API layer.
- Keep the codebase simple, traceable, and easy to extend.
- Start from an empty repository with a clear implementation roadmap.

## Initial Scope

This first iteration establishes:

- Repository bootstrap.
- Project documentation.
- A visible source folder for future code.
- A task list to track implementation steps.

## Current Status

The project has successfully discovered the site and its `siteId` for "La Boutique 142b" but is currently blocked on Wix Stores API access due to 403 Permission Denied responses when using the current API key. This suggests the API key is not properly scoped for Stores even though it functions correctly for Sites.

- `siteId`: `9f84a120-97e7-4bed-8015-cfe006d50209`
- `query-sites-direct.js` → 200 OK
- `get-catalog-version.js` → 403
- `query-products-v3.js` → 403

## Next Steps

1. Investigate API key permissions in Wix API Keys Manager to ensure Stores permissions are properly assigned.
2. Consider switching to OAuth or app installation with correct permissions if API key approach continues to fail.
3. Implement proper error handling and logging for API failures in the control layer.
4. Add detailed usage examples once Stores API access is confirmed.

## Technical Stack

**Runtime:** Node.js (v20+)
**Language:** JavaScript (ES modules)
**Package Manager:** npm
**Structure:** src/ for core logic, docs/ for documentation

## Planned Structure

```text
AgentWixAPI/
├── README.md
├── tasks.md
├── src/
│   └── index.js (main entry)
└── package.json (next)
```

## Notes

This repository was initialized from:

- https://github.com/edilakes/AgentWixAPI.git

