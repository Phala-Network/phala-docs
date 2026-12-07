#!/usr/bin/env node
// Test dstack SDK 0.6 JavaScript examples (guest agent API v1, needs dstack OS 0.6.0+)
// Usage: export DSTACK_ENDPOINT=https://your-endpoint && npm test

import { DstackClient } from '@phala/dstack-sdk';
import crypto from 'crypto';
import { decode } from '@msgpack/msgpack';

const endpoint = process.env.DSTACK_ENDPOINT || 'http://localhost';
const client = new DstackClient(endpoint);
let pass = 0, fail = 0;

console.log(`🔗 Testing: ${endpoint}\n`);

async function test(name, fn) {
  try {
    await fn();
    console.log(`✅ ${name}`);
    pass++;
  } catch (error) {
    console.log(`❌ ${name}: ${error.message}`);
    fail++;
  }
}

await test('info()', async () => {
  const info = await client.info();
  if (!info.app_id?.length || !info.compose_hash?.length) throw new Error('Invalid response');
});

await test('getKey()', async () => {
  const result = await client.getKey('test/js/v1', 'secp256k1');
  if (!(result.key instanceof Uint8Array) || result.key.length !== 32)
    throw new Error('Invalid key');
});

await test('attest() - quote, event log and report data', async () => {
  const nonce = crypto.randomBytes(32);
  const { attestation } = await client.attest(nonce);
  const doc = decode(attestation);
  const quote = Buffer.from(doc.platform.data.quote);
  if (quote.length === 0) throw new Error('Empty quote');
  if (!doc.platform.data.event_log) throw new Error('Missing event log');
  const reportData = Buffer.from(doc.stack.data.report_data);
  if (!reportData.subarray(0, nonce.length).equals(nonce)) throw new Error('Report data mismatch');
});

await test('attest() - hashed data', async () => {
  const hash = crypto.createHash('sha256').update('test').digest();
  const { attestation } = await client.attest(hash);
  if (!(attestation instanceof Uint8Array) || attestation.length === 0)
    throw new Error('Invalid response');
});

await test('getKey() - deterministic', async () => {
  const k1 = await client.getKey('test/v1', 'secp256k1');
  const k2 = await client.getKey('test/v1', 'secp256k1');
  if (Buffer.compare(Buffer.from(k1.key), Buffer.from(k2.key)) !== 0) throw new Error('Keys differ');
});

console.log(`\n📊 ${pass} passed, ${fail} failed`);
process.exit(fail > 0 ? 1 : 0);
