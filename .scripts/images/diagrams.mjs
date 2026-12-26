import { Diagram } from './kit.mjs'
const D = (w, h, f) => { const d = new Diagram(w, h); f(d); return d }
export const diagrams = {
  'app-containers': D(760, 132, (d) => {
    d.area('app', 1, 1, 758, 130, 'Your application (docker-compose.yml)')
    ;['A', 'B', 'C'].forEach((s, i) => d.node('c' + i, 21 + i * 246, 42, 226, 66, [`Container ${i + 1}`, `Service ${s}`]))
  }),
  'cvm-architecture': D(760, 372, (d) => {
    d.area('cvm', 170, 76, 589, 295, 'Confidential VM (CVM)', { tee: true, at: 'bottom' })
    ;['A', 'B', 'C'].forEach((s, i) => {
      const x = 190 + i * 187
      d.node('u' + i, x + 42, 1, 90, 32, 'User', { round: true }).node('c' + i, x, 96, 174, 66, [`Container ${i + 1}`, `Service ${s}`])
      d.link([`u${i}.b`, `c${i}.t`], { both: true }).link([`c${i}.b`, [x + 87, 250]], { both: true })
    })
    d.text(190 + 87 + 12, 211, 'dstack SDK', { size: 12, fill: 'muted', anchor: 'start' })
    d.node('agent', 190, 250, 548, 78, ['dstack guest agent', 'Attestation and keys, on /var/run/dstack.sock'])
    d.node('kms', 1, 250, 110, 78, ['KMS', 'Key service']).link(['kms.r', 'agent.l'], { kind: 'proof', label: 'App keys', lx: 140, ly: 279 })
  }),
  'key-derivation': D(760, 326, (d) => {
    d.area('derot', 1, 1, 758, 324, 'DeRoT').area('store', 352, 116, 394, 200, 'Storage service', { open: true, at: 'bottom' }).area('w', 566, 14, 168, 270, 'TEE worker', { tee: true })
    d.node('root', 16, 52, 104, 46, 'RootKey').node('app', 226, 52, 116, 46, 'AppRootKey', { dash: true }).node('seal', 580, 52, 140, 46, 'SealingKey_{epoch}')
    d.node('s1', 366, 130, 116, 46, 'StorageKey_{1}').node('s1e', 580, 130, 140, 46, 'StorageKey_{1, epoch}').node('sn', 366, 224, 116, 46, 'StorageKey_{n}').node('sne', 580, 224, 140, 46, 'StorageKey_{n, epoch}')
    d.link(['root.r', 'app.l'], { label: ['deployer, app', 'hash, nonce'], ly: 48 }).link(['app.r', 'seal.l'], { label: '“seal”, epoch', ly: 67 })
    d.link([[326, 98], [326, 153], 's1.l'], { label: '“Amazon S3”', lx: 318, ly: 146, anchor: 'end' }).link([[236, 98], [236, 247], 'sn.l'], { label: '“Azure”', lx: 228, ly: 240, anchor: 'end' })
    d.link(['s1.r', 's1e.l'], { label: 'epoch', lx: 524 }).link(['sn.r', 'sne.l'], { label: 'epoch', lx: 524 }).text(424, 206, '…', { size: 18, fill: 'muted' }).text(650, 206, '…', { size: 18, fill: 'muted' })
  }),
  'key-chain-governance': D(760, 330, (d) => {
    d.area('bc', 300, 1, 459, 124, 'Governance smart contract')
    d.node('digest', 318, 44, 200, 58, ['Digest', 'Approved executable']).node('pub', 540, 44, 200, 58, ['RootPubKey', 'Checks app keys'])
    d.node('ver', 1, 44, 150, 58, 'Verifier').node('code', 1, 240, 150, 58, ['DeRoT code', 'Open source'])
    d.area('t1', 300, 204, 218, 124, 'DeRoT node', { tee: true }).area('t2', 541, 204, 218, 124, 'DeRoT node', { tee: true })
    d.node('e1', 318, 246, 182, 58, ['Executable', 'Measured by the TEE']).node('e2', 559, 246, 182, 58, ['Executable', 'Measured by the TEE'])
    d.link(['ver.r', [300, 73]], { kind: 'proof', label: 'Reads', lx: 225 }).link(['ver.b', 'code.t'], { kind: 'proof', label: 'Reviews', lx: 84, ly: 176, anchor: 'start' })
    d.link([[151, 92], [300, 220]], { kind: 'proof', label: ['Checks', 'attestation'], lx: 238, ly: 146, anchor: 'start' })
    d.link(['code.r', [300, 269]], { label: ['Reproducible', 'build'], ly: 288 })
    d.link([[409, 204], [409, 102]], { label: 'Must match', lx: 421, ly: 168, anchor: 'start' }).link([[650, 204], [650, 180], [409, 180]], { plain: true })
  }),
  'decentralized-root-of-trust': D(760, 420, (d) => {
    d.node('gov', 236, 1, 288, 62, ['Governance contract', 'Hardware blocklist and KMS code hash'])
    d.area('rot', 200, 118, 360, 108, 'Decentralized root of trust', { tee: true })
    ;[['KMS 1', 214], ['KMS 2', 324], ['KMS n', 450]].forEach(([s, x], i) => d.node('k' + i, x, 158, 96, 48, s)); d.text(435, 187, '…', { size: 18, fill: 'muted' })
    d.node('cpu1', 1, 144, 120, 56, ['CPU', 'Root of trust']).node('gpu', 1, 294, 120, 56, ['GPU', 'Root of trust']).node('cpu2', 1, 363, 120, 56, ['CPU', 'Root of trust'])
    d.area('tee', 200, 298, 360, 120, 'Your app’s CVM', { tee: true }).node('app', 260, 340, 240, 56, 'TEE app').node('user', 660, 340, 99, 56, 'User', { round: true })
    d.link(['gov.b', 'rot.t'], { label: 'Controls', lx: 392, ly: 95, anchor: 'start' }).link(['cpu1.r', 'rot.l'], { label: 'Measures', ly: 163 })
    d.link(['rot.b', 'tee.t'], { kind: 'proof', label: 'Measures and derives keys', lx: 392, ly: 267, anchor: 'start' })
    d.link(['gpu.r', [200, 322]], { label: 'Measures', ly: 313 }).link(['cpu2.r', [200, 391]], { label: 'Measures', ly: 382 })
    d.link(['app.r', 'user.l'], { kind: 'proof', label: ['Remote', 'attestation'], lx: 610, ly: 339 })
  }),
  'confidential-inference': D(760, 396, (d) => {
    d.node('reg', 1, 72, 150, 72, ['Onchain registry', 'Image hash'])
    d.area('cpu', 248, 1, 226, 204, 'CPU TEE', { tee: true }).text(462, 21, 'Intel TDX, AMD SEV', { size: 11.5, fill: 'muted', anchor: 'end' })
    d.node('rt', 266, 42, 190, 62, ['LLM runtime', 'PyTorch']).node('drv', 266, 122, 190, 62, 'NVIDIA driver')
    d.area('gpu', 578, 1, 181, 204, 'GPU', { tee: true }).node('llm', 596, 42, 145, 142, ['LLM', 'NVIDIA GPU', 'in TEE mode'])
    d.link(['reg.r', [248, 108]], { label: ['Reproducible', 'build'], ly: 85 }).link(['rt.r', [596, 73]], { both: true, kind: 'proof', label: 'Encrypted', lx: 526, ly: 64 }).link(['drv.r', [596, 153]], { label: 'Starts', lx: 526, ly: 144 })
    d.node('ca', 266, 318, 190, 58, 'CPU attestation', { color: 'proof' }).node('ga', 578, 318, 181, 58, 'GPU attestation', { color: 'proof' })
    d.link(['cpu.b', 'ca.t'], { kind: 'proof', label: ['Boot chain, VM and', 'Docker image hashes'], lx: 373, ly: 254, anchor: 'start' }).link(['gpu.b', 'ga.t'], { kind: 'proof', label: 'Measurements', lx: 658, ly: 262, anchor: 'end' })
    d.text(361, 394, 'Endorsed by Intel or AMD', { size: 12, fill: 'muted' })
    d.text(668, 394, 'Endorsed by NVIDIA', { size: 12, fill: 'muted' })
  }),
  'hardware-root-of-trust': D(760, 330, (d) => {
    d.node('intel', 300, 1, 160, 50, 'Intel').node('cpu', 1, 134, 170, 62, ['CPU', 'Root of trust']).area('tee', 278, 108, 204, 114, 'TDX VM or SGX enclave', { tee: true }).node('app', 296, 146, 168, 56, 'App').node('user', 640, 140, 119, 56, 'User', { round: true }).node('code', 300, 279, 160, 50, 'Source code')
    d.link(['intel.l', [86, 26], 'cpu.t'], { label: 'Makes the CPU and provisions its key', lx: 98, ly: 60, anchor: 'start' }).link(['intel.r', [700, 26], [700, 140]], { label: 'Quote collateral', lx: 690, ly: 60, anchor: 'end' })
    d.link(['cpu.r', 'tee.l'], { label: ['Measures,', 'derives keys'], ly: 142 }).link(['tee.r+3', 'user.l'], { kind: 'proof', label: ['Remote', 'attestation'], ly: 144 }).link(['code.t', 'tee.b'], { label: 'Reproducible build', lx: 392, ly: 255, anchor: 'start' })
    d.text(1, 226, 'A leaked key breaks every guarantee:', { size: 12, fill: 'bad', anchor: 'start' }).text(1, 243, 'this chip is a single point of failure.', { size: 12, fill: 'bad', anchor: 'start' })
  }),
  'domain-certificates': D(760, 372, (d) => {
    d.area('derot', 1, 1, 446, 196, 'DeRoT', { tee: true }).node('routes', 19, 44, 174, 128, ['Routes', 'App 1 → IP 1', 'App 2 → IP 2']).node('root', 292, 44, 137, 48, 'RootKey').node('cert', 292, 124, 137, 48, 'TLS certificate')
    d.area('a1', 1, 262, 200, 109, 'CVM', { tee: true }).node('app1', 19, 302, 164, 48, 'App 1').area('a2', 247, 262, 200, 109, 'CVM', { tee: true }).node('app2', 265, 302, 164, 48, 'App 2')
    d.area('net', 527, 1, 232, 370, 'Network services').node('ct', 545, 36, 196, 92, ['Certificate Transparency', 'Logs every certificate', 'issued for the domain']).node('dns', 545, 146, 196, 92, ['DNS server', 'CAA: only letsencrypt.org', 'may issue for derot.com']).node('ca', 545, 280, 196, 70, ['Certificate authority', 'letsencrypt.org'])
    d.link(['root.b', 'cert.t'], { kind: 'proof', label: 'Private key', lx: 370, ly: 113, anchor: 'start' }).link(['a1.t', [101, 172]], { label: 'Registers', lx: 111, ly: 235, anchor: 'start' }).link([[347, 262], [347, 230], [180, 230], [180, 172]], {})
    d.link(['cert.r-8', [487, 140], [487, 180], [545, 180]], { label: '' }).link([[545, 315], [470, 315], [470, 157], [429, 157]], { kind: 'proof', label: 'Signs', lx: 478, ly: 306, anchor: 'start' })
  }),
  'nitro-enclave': D(760, 420, (d) => {
    d.node('img', 470, 1, 230, 48, ['Your Docker image'])
    d.area('ec2', 170, 100, 589, 319, 'EC2 instance').area('enc', 392, 166, 349, 236, 'Nitro Enclave').node('util', 410, 206, 148, 62, ['dstack-util', 'Gets the keys']).node('app', 575, 206, 148, 62, ['Your app', 'Uses the keys']).node('nsm', 410, 322, 313, 58, ['Nitro Secure Module (NSM)', 'Signs PCR0, PCR1 and PCR2'])
    d.node('proxy', 188, 206, 124, 62, ['VSOCK proxy', 'On the host']).node('kms', 1, 206, 106, 62, 'dstack-kms', { tee: true }).lock(8, 188)
    d.link(['img.b', [585, 166]], { label: ['1. nitro-cli', 'build-enclave'], lx: 597, ly: 76, anchor: 'start' }).link(['nsm.t-83', 'util.b'], { kind: 'proof', label: '2. Attestation document', lx: 496, ly: 300, anchor: 'start' })
    d.link(['util.l', 'proxy.r'], { both: true, label: '3. VSOCK', ly: 227 }).link(['proxy.l', 'kms.r'], { both: true, label: '4. Keys', lx: 139, ly: 227 }).link(['util.r', 'app.l'], { plain: false })
  }),
  'whitepaper-trust-models': D(760, 300, (d) => {
    d.text(1, 16, 'Web2', { anchor: 'start', weight: 500 }).text(411, 16, 'Web3', { anchor: 'start', weight: 500 }).rule(380, 1, 380, 299)
    d.area('s', 1, 36, 348, 112, 'Centralized server').node('a', 19, 72, 140, 54, 'App').node('u', 191, 72, 140, 54, 'User data').link(['a.r', 'u.l'])
    d.area('z', 411, 36, 348, 112, 'Zero Trust platform', { tee: false }).node('a2', 429, 72, 140, 54, ['App', 'Multisig rules']).node('u2', 601, 72, 140, 54, 'User data').link(['a2.r', 'u2.l'])
    d.node('us', 1, 238, 120, 48, 'User', { round: true }).node('dev', 229, 238, 120, 48, 'Developer', { round: true }).link(['us.t', [61, 126]], { label: 'Uses', lx: 71, ly: 200, anchor: 'start' }).link([[289, 238], [289, 190], [120, 190], [120, 126]], { kind: 'bad', label: 'Full control', lx: 225, ly: 182 })
    d.node('us2', 411, 238, 100, 48, 'User', { round: true }).node('sig', 535, 238, 100, 48, 'Signers', { round: true }).node('dev2', 659, 238, 100, 48, 'Developer', { round: true })
    d.link(['us2.t', [461, 126]], { kind: 'proof', label: ['Verifies', 'and uses'], lx: 453, ly: 180, anchor: 'end' }).link([[585, 238], [585, 190], [535, 190], [535, 126]], { kind: 'proof', label: 'Approve', lx: 595, ly: 206, anchor: 'start' }).link(['dev2.l', 'sig.r'], { label: '' }).text(709, 226, 'No direct control', { size: 12, fill: 'muted' })
  }),
  'whitepaper-architecture': D(760, 372, (d) => {
    d.area('srv', 1, 1, 448, 370, 'TEE server').node('v1', 19, 44, 110, 92, 'CVM', { tee: true }).node('v2', 19, 156, 110, 92, 'CVM', { tee: true }).area('cvm', 149, 44, 282, 204, 'CVM', { tee: true }).area('dk', 167, 80, 246, 80, 'Containers').node('a', 181, 106, 102, 42, 'TEE app').node('b', 297, 106, 102, 42, 'TEE app').node('os', 167, 180, 246, 48, 'dstack-os').node('vmm', 19, 300, 412, 50, ['dstack-vmm', 'Hypervisor'])
    d.link([[290, 300], [290, 248]], { label: 'Manages', lx: 300, ly: 280, anchor: 'start' })
    d.node('user', 590, 1, 120, 46, 'User', { round: true }).node('gw', 541, 100, 218, 54, 'dstack-gateway', { tee: true }).node('kms', 541, 177, 218, 54, 'dstack-kms', { tee: true }).node('gov', 541, 300, 218, 50, 'On-chain governance')
    d.link(['user.b', 'gw.t'], { label: 'ZT-HTTPS (TLS)', lx: 660, ly: 78, anchor: 'start' }).link(['gw.l', 'b.r'], { label: 'Traffic', lx: 495, ly: 119 }).link(['kms.l', 'os.r'], { both: true, kind: 'proof', label: ['Attestation,', 'keys'], lx: 495, ly: 180 }).link(['gov.t', 'kms.b'], { kind: 'proof', label: 'Controls', lx: 660, ly: 270, anchor: 'start' })
  }),
  'whitepaper-sgx-keys': D(760, 416, (d) => {
    d.area('hw', 190, 1, 480, 92, 'Keys fixed in the hardware').node('rp', 208, 32, 190, 46, 'Root provisioning key').node('rs', 462, 32, 190, 46, 'Root seal key')
    d.node('sv', 1, 140, 170, 46, 'Current security version').node('kr', 208, 140, 190, 46, 'Key recovery transform', { round: true }).node('e1', 1, 250, 170, 46, 'EGETKEY derives', { round: true }).node('em', 228, 250, 170, 46, 'Enclave measurements').node('e2', 472, 250, 170, 46, 'EGETKEY derives', { round: true })
    d.node('ak', 1, 368, 170, 46, 'Attestation key', { color: 'proof' }).node('sk', 472, 368, 170, 46, 'Seal key', { color: 'proof' })
    d.link(['rp.b', 'kr.t']).link(['sv.r', 'kr.l']).link([[303, 186], [303, 214], [86, 214], [86, 250]]).link([[303, 214], [530, 214], [530, 250]]).link([[584, 78], [584, 250]]).link(['em.l', 'e1.r']).link(['em.r', 'e2.l']).link(['e1.b', 'ak.t']).link(['e2.b', 'sk.t'])
  }),
  'whitepaper-kms': D(760, 330, (d) => {
    d.text(1, 16, 'On chain', { anchor: 'start', fill: 'muted', size: 12.5 }).text(1, 172, 'Off chain', { anchor: 'start', fill: 'muted', size: 12.5 }).rule(1, 148, 759, 148)
    d.area('gov', 264, 1, 495, 112, 'Governance contract (KmsAuth)').node('dg', 282, 40, 220, 52, 'KMS digest').node('pk', 521, 40, 220, 52, 'Root public key')
    d.node('code', 1, 246, 150, 54, 'Open source code').area('t1', 264, 206, 238, 122, 'KMS node', { tee: true }).node('k1', 282, 248, 202, 54, 'dstack-kms').area('t2', 521, 206, 238, 122, 'KMS node', { tee: true }).node('k2', 539, 248, 202, 54, 'dstack-kms')
    d.link(['code.r', [264, 273]], { label: ['Verifiable', 'build'], ly: 250 }).link([[340, 206], [340, 92]], { kind: 'proof', label: 'Measurement must match', lx: 350, ly: 138, anchor: 'start' }).link([[600, 206], [600, 180], [340, 180]], { kind: 'proof', plain: true }).link([[680, 206], [680, 92]], { dash: true, label: 'Publishes', lx: 690, ly: 138, anchor: 'start' })
  }),
  'whitepaper-measured-boot': D(760, 430, (d) => {
    d.area('cvm', 90, 1, 330, 352, 'CVM', { tee: true }).area('q', 560, 1, 199, 352, 'TEE quote')
    const R = [['App image, KMS config', 'RTMR3'], ['Root filesystem', 'RTMR2'], ['Kernel and initrd', 'RTMR1'], ['VM hardware settings', 'RTMR0'], ['OVMF firmware', 'MRTD']]
    R.forEach(([a, b], i) => { const y = 38 + i * 62; d.node('l' + i, 132, y, 270, 46, a).node('r' + i, 578, y, 163, 46, b, { color: 'proof' }).link([`l${i}.r`, `r${i}.l`], { kind: 'proof' }) })
    d.text(490, 53, 'Hash recorded in', { size: 12, fill: 'muted' })
    d.node('hw', 108, 383, 294, 46, 'TEE hardware (TDX, SEV)').text(1, 224, 'Each layer', { size: 12, fill: 'muted', anchor: 'start' }).text(1, 239, 'measures', { size: 12, fill: 'muted', anchor: 'start' }).text(1, 254, 'the next', { size: 12, fill: 'muted', anchor: 'start' })
    const up = (from, to, x, a = 0, b = 0) => d.link([[from > 380 ? 108 : 132, from + a], [x, from + a], [x, to + b], [132, to + b]])
    up(406, 309, 74, 0, 10); up(309, 247, 119, -12, 10); up(309, 185, 105, -4, 10); up(185, 123, 119, -10, 10); up(123, 61, 119, -10, 0)
  }),
  'whitepaper-code-governance': D(760, 420, (d) => {
    d.text(1, 176, 'On chain', { anchor: 'start', fill: 'muted', size: 12.5 }).text(1, 228, 'Off chain', { anchor: 'start', fill: 'muted', size: 12.5 }).rule(1, 200, 759, 200)
    d.node('a1', 96, 1, 116, 46, 'AppAuth_{1}').node('a2', 226, 1, 116, 46, 'AppAuth_{2}').text(365, 29, '…', { size: 18, fill: 'muted' }).node('an', 390, 1, 116, 46, 'AppAuth_{n}').node('dev', 624, 1, 135, 46, 'Developers', { round: true })
    d.node('ka', 226, 118, 116, 46, 'KmsAuth').link([[154, 47], [154, 141], 'ka.l']).link(['a2.b', 'ka.t']).link([[448, 47], [448, 141], 'ka.r'], { kind: 'proof', label: '2. Approved', lx: 458, ly: 100, anchor: 'start' }).link(['dev.l', 'an.r'], { label: ['1. Submit the', 'new code hash'], lx: 565, ly: 48 })
    d.area('kms', 96, 262, 290, 116, 'dstack-kms', { tee: true }).node('n1', 114, 302, 120, 52, 'KMS node').node('n2', 248, 302, 120, 52, 'KMS node').area('tee', 560, 228, 199, 190, 'App', { tee: true }).node('old', 578, 268, 163, 52, 'Old code').node('new', 578, 344, 163, 52, 'New code')
    d.link([[284, 164], [284, 262]], { kind: 'proof', label: '3. Authorizes', lx: 294, ly: 240, anchor: 'start' }).link([[386, 294], [578, 294]], { label: 'Shares keys', lx: 473, ly: 286 }).link([[386, 366], [578, 366]], { kind: 'proof', label: '4. Shares keys', lx: 473, ly: 358 })
  }),
  'whitepaper-zt-tls': D(760, 390, (d) => {
    d.text(1, 384, 'Web3', { anchor: 'start', fill: 'muted', size: 12.5 }).text(759, 384, 'Web2', { anchor: 'end', fill: 'muted', size: 12.5 }).rule(536, 1, 536, 389)
    d.node('user', 1, 114, 90, 46, 'User', { round: true }).area('gw', 146, 48, 350, 178, 'dstack-gateway', { tee: true }).node('rt', 164, 90, 162, 112, ['Routes', 'aa.dstack.com → App 1', 'bb.dstack.com → App 2']).node('sk', 352, 90, 126, 44, 'Secret key').node('crt', 352, 158, 126, 44, 'TLS certificate')
    d.node('a1', 164, 296, 126, 50, 'App 1', { tee: true }).node('a2', 330, 296, 126, 50, 'App 2', { tee: true }).link(['user.r', [146, 137]]).link([[227, 226], [227, 296]]).link([[227, 258], [393, 258], [393, 296]]).link(['sk.b', 'crt.t'])
    d.node('ct', 575, 1, 184, 96, ['Certificate Transparency', 'letsencrypt: expected', 'Any other: rejected']).node('dns', 575, 140, 184, 80, ['DNS server', 'CAA: only', 'letsencrypt']).node('ca', 575, 290, 184, 62, ['Certificate authority', 'letsencrypt'])
    d.link(['ct.b', 'dns.t'], { label: 'Monitors', lx: 677, ly: 123, anchor: 'start' }).link([[478, 172], [575, 172]]).link([[575, 321], [516, 321], [516, 190], [478, 190]], { kind: 'proof', label: 'Issues', lx: 524, ly: 312, anchor: 'start' })
  }),
}
