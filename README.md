# Phala Documentation

Source of [docs.phala.com](https://docs.phala.com), built with [Mintlify](README_mintlify.md). Report problems in [GitHub issues](https://github.com/Phala-Network/phala-docs/issues).

## Analytics

`google-tags.js` loads Google Analytics and Tag Manager. Do not add the `ga4` or `gtm`
integration to `docs.json`: they would load before the consent default for European visitors.

## Confidential Inference documentation

This repository owns all of its Confidential Inference text. Nothing is synced from or to another
repository.

- `snippets/aci/` has the protocol, security and Private AI Proxy text that pages import. The
  hostname, API key variable and links come from `snippets/site.jsx`.
- `inference-openapi.yaml` has the verification endpoints. The pages in
  `phala-cloud/confidential-ai/confidential-model/api-reference/` bind to it with `openapi:`.

docs.redpill.ai describes the same gateway in its own repository. When a protocol or security fact
changes, update both.
