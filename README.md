# AI Agent × Elasticsearch Tools

An AI Agent that integrates with **Elasticsearch** to **upload data**, **index**, and **search** via simple tool calls.  
The stack includes a secured (TLS + auth) single-node Elasticsearch provisioned with Docker Compose.

---

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
  - [Elastic Stack `.env`](#elastic-stack-env)
  - [Agent `.env`](#agent-env)
- [Run & Verify](#run--verify)
- [Agent Tooling (Examples)](#agent-tooling-examples)
- [Typical Workflows](#typical-workflows)
- [Kibana (Optional)](#kibana-optional)
- [Troubleshooting](#troubleshooting)
- [FAQ](#faq)
- [Security Notes](#security-notes)
- [Teardown](#teardown)
- [License](#license)

---

## Features

- **Upload & Ingest**: Send raw JSON or files to be indexed.
- **Index Management**: Create/update indices, mappings, and bulk index documents.
- **Search**: Full-text, filters, aggregations; hybrid/vector enabled if configured in ES.
- **Secure by Default**: HTTPS (self-signed CA), basic auth, passwords set via `.env`.
- **Containerized**: Reproducible, portable setup with Docker Compose.

---

## Architecture

- **Elasticsearch** (`es01`)  
  Single node with security (xpack) enabled, TLS on HTTP and transport layers.
- **Setup** (one-shot)  
  Generates CA + node certificates and sets `kibana_system` password.
- **AI Agent**  
  Your application code that calls Elasticsearch through tool interfaces.

> Kibana can be added if desired. The provided Compose focuses on Elasticsearch + setup.

---

## Project Structure

```text
.
├─ elastic-stack/
│  ├─ docker-compose.yml        # Elasticsearch/Setup services
│  └─ .env                      # Stack version + credentials
├─ agent/
│  ├─ src/                      # Your AI Agent code
│  ├─ .env                      # Agent-side config (ES URL, creds)
│  └─ requirements.txt / package.json
└─ README.md
```

## 🚀 Run Elasticsearch with Docker

### 1) Prerequisites
- Docker Engine + Docker Compose V2
- Open port `9200` on your machine

### 2) Create `.env` in `elastic-stack/`
Create a file `elastic-stack/.env` with your settings (edit passwords as needed):
(follow .env.example file)
```env
ELASTIC_PASSWORD=tuannghia
KIBANA_PASSWORD=tuannghia

STACK_VERSION=8.14.3

CLUSTER_NAME=docker-cluster

LICENSE=basic

ES_PORT=9200
KIBANA_PORT=5601

ES_MEM_LIMIT=1073741824
KB_MEM_LIMIT=1073741824
LS_MEM_LIMIT=1073741824

ENCRYPTION_KEY=c34d38b3a14956121ff2170e5030b471551370178f43e5626eec58b04a30fae2
```
