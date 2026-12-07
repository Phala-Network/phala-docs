#!/usr/bin/env python3
# Test dstack SDK 0.6 Python examples (guest agent API v1, needs dstack OS 0.6.0+)
# Usage: export DSTACK_ENDPOINT=https://your-endpoint && python test-py.py

import os
import sys
import hashlib
import secrets
import msgpack
from dstack_sdk import DstackClient

endpoint = os.environ.get('DSTACK_ENDPOINT', 'http://localhost')
client = DstackClient(endpoint)
pass_count = 0
fail_count = 0

print(f"🔗 Testing: {endpoint}\n")

def test(name, fn):
    global pass_count, fail_count
    try:
        fn()
        print(f"✅ {name}")
        pass_count += 1
    except Exception as e:
        print(f"❌ {name}: {e}")
        fail_count += 1

def check(condition, message):
    if not condition:
        raise ValueError(message)

def check_info():
    info = client.info()
    check(len(info.app_id) > 0 and len(info.compose_hash) > 0, 'Invalid response')

def check_get_key():
    result = client.get_key('test/py/v1', 'secp256k1')
    check(len(result.key) == 32, 'Invalid key')

def check_attest():
    nonce = secrets.token_bytes(32)
    result = client.attest(nonce)
    doc = msgpack.unpackb(result.attestation)
    quote = bytes(doc['platform']['data']['quote'])
    check(len(quote) > 0, 'Empty quote')
    check('event_log' in doc['platform']['data'], 'Missing event log')
    report_data = bytes(doc['stack']['data']['report_data'])
    check(report_data[:len(nonce)] == nonce, 'Report data mismatch')

def check_attest_hashed():
    digest = hashlib.sha256(b'test').digest()
    result = client.attest(digest)
    check(len(result.attestation) > 0, 'Invalid response')

def check_deterministic():
    k1 = client.get_key('test/v1', 'secp256k1')
    k2 = client.get_key('test/v1', 'secp256k1')
    check(k1.key == k2.key, 'Keys differ')

test('info()', check_info)
test('get_key()', check_get_key)
test('attest() - quote, event log and report data', check_attest)
test('attest() - hashed data', check_attest_hashed)
test('get_key() - deterministic', check_deterministic)

print(f"\n📊 {pass_count} passed, {fail_count} failed")
sys.exit(1 if fail_count > 0 else 0)
