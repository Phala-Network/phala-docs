# Phala Documentation

Source of [docs.phala.com](https://docs.phala.com), built with [Mintlify](README_mintlify.md). Report problems in [GitHub issues](https://github.com/Phala-Network/phala-docs/issues).

## Analytics

`google-tags.js` loads Google Analytics and Tag Manager. Do not add the `ga4` or `gtm`
integration to `docs.json`: they would load before the consent default for European visitors.

## Shared Confidential Inference documentation

RedPill owns the shared ACI topics in
[redpill-ai/redpill-docs](https://github.com/redpill-ai/redpill-docs/tree/main/snippets/aci).
Edit those topics in RedPill and regenerate its manifest. Phala owns the page frontmatter,
navigation, and `snippets/site.jsx`, including the inference hostname and API key variable.
Private AI Proxy uses the shared snippets for installation and usage instructions. Phala owns
its desktop download links, account setup, and screenshots.

RedPill's sync workflow mirrors `snippets/aci/` and records the source commit in
`snippets/aci/SOURCE`. It opens or updates the `sync/aci-snippets` pull request, waits for
**Validate shared ACI docs**, **🔍 Validate Documentation**, and other reported checks on that
revision, then requests a squash merge with the exact checked SHA. Failed checks, a changed
revision, or a GitHub branch protection rejection leave the pull request open. To retry,
run **Sync shared ACI docs to Phala** on RedPill's `main` branch.
