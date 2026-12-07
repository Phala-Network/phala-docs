# dstack SDK 0.6 API Tests

This directory contains test scripts to validate the dstack SDK 0.6 examples in our documentation. They call the guest agent API v1 (`/v1/...`), which needs dstack OS 0.6.0 or newer on the CVM that runs the proxy.

## Architecture

1. **Nginx Proxy** (`docker-compose.yml`) - Deploys to Phala Cloud to expose `/var/run/dstack.sock` as HTTP
2. **Test Scripts** - Run locally to verify all v1 API patterns work correctly

## Step 1: Deploy the Proxy to Phala Cloud

1. Go to [Phala Cloud Dashboard](https://cloud.phala.com/dashboard)
2. Click **Deploy** → **docker-compose.yml**
3. Copy and paste the entire contents of `docker-compose.yml` from this directory
4. Set a name (e.g., "dstack-api-proxy")
5. Click **Deploy**
6. Once deployed, go to the **Network** tab and copy your public endpoint:

   ```text
   https://[app-id]-80.dstack-prod7.phala.network
   ```

## Step 2: Run Tests Locally

### Curl Tests

```bash
cd .scripts/test-dstack-examples

# Set your endpoint
export DSTACK_ENDPOINT=https://[app-id]-80.dstack-prod7.phala.network

# Run tests
./test-curl.sh
```

### JavaScript Tests

```bash
cd .scripts/test-dstack-examples

# Install dependencies
npm install

# Set your endpoint
export DSTACK_ENDPOINT=https://[app-id]-80.dstack-prod7.phala.network

# Run tests
npm test
```

### Python Tests

```bash
cd .scripts/test-dstack-examples

# Install dependencies
pip install -r requirements.txt

# Set your endpoint
export DSTACK_ENDPOINT=https://[app-id]-80.dstack-prod7.phala.network

# Run tests
python test-py.py
```

## What the Tests Validate

### Curl (`test-curl.sh`)

- ✅ `/v1/GetKey` - Derive deterministic 32-byte key (needs `domain` and `algorithm`)
- ✅ `/v1/Attest` - Generate an attestation with report data
- ✅ Deterministic key derivation

### JavaScript (`test-js.mjs`)

- ✅ `info()` - Get TEE information (app_id, compose_hash)
- ✅ `getKey()` - Derive deterministic 32-byte key
- ✅ `attest()` - Generate an attestation, decode it, and check the quote, the event log and the report data
- ✅ `attest()` - Generate an attestation over a SHA256 hash
- ✅ Deterministic key derivation

### Python (`test-py.py`)

- ✅ `info()` - Get TEE information (app_id, compose_hash)
- ✅ `get_key()` - Derive deterministic 32-byte key
- ✅ `attest()` - Generate an attestation, decode it, and check the quote, the event log and the report data
- ✅ `attest()` - Generate an attestation over a SHA256 hash
- ✅ Deterministic key derivation

## Expected Output

### Curl Tests

```text
🔗 Testing: https://abc123-80.dstack-prod7.phala.network

✅ GetKey
✅ Attest
✅ GetKey - deterministic

📊 3 passed, 0 failed
```

### JavaScript Tests

```text
🔗 Testing: https://abc123-80.dstack-prod7.phala.network

✅ info()
✅ getKey()
✅ attest() - quote, event log and report data
✅ attest() - hashed data
✅ getKey() - deterministic

📊 5 passed, 0 failed
```

## Troubleshooting

**Error: Service not reachable**

- Verify the CVM is running in Phala Cloud dashboard
- Check the endpoint URL is correct
- Ensure port 80 is exposed in the Network tab

**Error: Connection refused**

- The nginx proxy may not have started correctly
- Check CVM logs in Phala Cloud dashboard
- Verify `/var/run/dstack.sock` exists in the container

**Error: Missing signature_chain**

- This indicates the API response structure doesn't match v1
- Check that the SDK is version 0.6 or newer: `@phala/dstack-sdk@latest`
- A 404 on `/v1/...` means the CVM runs dstack OS 0.5.x. Use OS 0.6.0 or newer

## Files

- `docker-compose.yml` - Single-file nginx proxy (deploy this to Phala Cloud)
- `test-js.mjs` - JavaScript test suite
- `test-py.py` - Python test suite
- `package.json` - JavaScript dependencies (run `npm install` to refresh `package-lock.json`, which still pins SDK 0.5.7)
- `requirements.txt` - Python dependencies

## Cleanup

When done testing, delete the CVM from Phala Cloud dashboard to stop incurring costs.
