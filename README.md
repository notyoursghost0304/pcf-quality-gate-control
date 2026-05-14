# PCF Quality Gate Control

Power Apps Component Framework showcase control that renders a compact quality gate status for model-driven and canvas apps.

## What It Demonstrates

- PCF manifest structure.
- TypeScript control lifecycle.
- Accessible status output.
- Deterministic rendering that can be tested outside Power Apps.

## Local Build

```powershell
npm install
npm run build
```

## Control Behavior

The control accepts a numeric score and a label:

- `0-59`: blocked
- `60-84`: review
- `85-100`: passed

This is a useful Dynamics/QA portfolio component because it can sit on a release, test evidence, or customer record and show whether automation quality gates are passing.
