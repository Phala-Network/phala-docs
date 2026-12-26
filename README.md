---
cover: images/phala-docs (1).jpg
coverY: -101
---

# Phala Documentation

Welcome to the official documentation for **Phala Cloud** - the secure cloud platform that enables AI developers to deploy applications with hardware-level privacy and verifiable computation.

## What is Phala Cloud

Phala Cloud is a next-generation cloud solution built on **Dstack** that provides you with a secure, user-friendly environment for running AI applications. You can deploy any standard Docker application directly into a **Trusted Execution Environment (TEE)**, ensuring your AI models and data remain confidential and tamper-proof.

### Key Features for AI Developers

- **Confidential AI computing**: Run LLMs and AI models on Confidential GPU with hardware-level security
- **Verifiable Results**: Cryptographic proof that your AI computations are genuine and unmodified  
- **Privacy Protection**: Complete confidentiality for your models, data, and algorithms
- **Easy Deployment**: Deploy existing Docker applications with zero code changes
- **Cost Effective**: Web2 pricing model, billed by the minute

## Getting Started

New to Phala Cloud? You can start here:

<Card title="Quick Start" icon="rocket" href="/phala-cloud/getting-started/overview">
  Deploy your first secure application in minutes
</Card>

<Card title="Phala Cloud Platform" icon="cloud" href="/phala-cloud/cvm/overview">
  Explore the complete cloud platform features
</Card>

<Card title="Confidential Inference" icon="shield" href="/phala-cloud/confidential-ai/overview">
  Call private LLMs through an OpenAI-compatible API
</Card>

## Core Concepts

Understanding Phala Cloud's architecture:

<CardGroup cols={2}>
  <Card title="Trusted Execution Environment" icon="lock" href="/phala-cloud/attestation/overview">
    Learn how TEE provides hardware-level security
  </Card>
  
  <Card title="Key Management" icon="key" href="/dstack/design-documents/key-management-protocol">
    Secure cryptographic key generation and management
  </Card>
  
  <Card title="Dstack SDK" icon="code" href="/dstack/getting-started">
    Developer tools for building on Phala Cloud
  </Card>
</CardGroup>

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

## Support

Need help? We're here to assist:

- **Documentation Issues**: Report problems with our docs on [GitHub](https://github.com/Phala-Network/phala-docs)
- **Technical Support**: Join our [Telegram community](https://t.me/+nbhjx1ADG9EyYmI9) for real-time help
- **Enterprise**: [Contact us](https://cloud.phala.com/contact) for enterprise solutions and partnerships

---

Ready to build secure AI? [Get started with Phala Cloud →](https://cloud.phala.com)
