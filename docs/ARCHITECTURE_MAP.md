# Better Drive — Architecture & Multi-Account Pooling Map

Visual map and data flow specification for Better Drive's pooled storage architecture.

---

## 1. High-Level System Architecture

```text
  +-------------------------------------------------------------+
  |                   User Client / Web UI                      |
  |             (Chrome, Firefox, Safari, Edge, Mobile)         |
  +------------------------------+------------------------------+
                                 |
                                 | HTTPS / JWT
                                 v
  +-------------------------------------------------------------+
  |              Better Drive Core Server (:4000)               |
  |                                                             |
  |  +-----------------------+     +-------------------------+  |
  |  |  Virtual Filesystem   |     |    Token Vault          |  |
  |  |  (SQLite WAL Mode)    |     |    (AES-256-GCM)        |  |
  |  +-----------------------+     +-------------------------+  |
  |                                                             |
  |  +-------------------------------------------------------+  |
  |  |            Storage Router & Allocation Engine         |  |
  |  |   - Dynamic free-space weighting                      |  |
  |  |   - Resumable chunk streaming                         |  |
  |  |   - Failover redundancy                               |  |
  |  +-------------------------------------------------------+  |
  +--------+------------------------+--------------------+------+
           |                        |                    |
           v                        v                    v
  +------------------+    +------------------+    +---------------+
  | Google Drive #1  |    | Google Drive #2  |    | S3 / R2 Bucket|
  |  (15 GB Free)    |    |  (15 GB Free)    |    |  (Unlimited)  |
  +------------------+    +------------------+    +---------------+
           \                        |                    /
            \                       |                   /
             v                      v                  v
  +-------------------------------------------------------------+
  |             Aggregated Unified Storage Pool                 |
  |       Result: 30 GB + S3 under one single file tree         |
  +-------------------------------------------------------------+
```

---

## 2. Storage Allocation Protocol

1. **Upload Initiation**:
   The client requests an upload ticket with file name, size, and SHA-256 hash.
2. **Allocation Selection**:
   The storage allocator queries connected accounts and picks the account with `availableBytes > file.size` with the largest available quota.
3. **Resumable Streaming**:
   The server streams 10 MB chunks directly to the target cloud provider without holding whole files on the host machine.
4. **Metadata Commitment**:
   Once the final chunk is verified by the provider ETag, the virtual file record is saved in SQLite and immediately reflects across all user views.

---

## 3. Security Boundaries

- **Zero Third-Party Telemetry**:
  No data or access tokens ever leave your host.
- **At-Rest Token Encryption**:
  All OAuth refresh tokens and S3 secret keys are encrypted with `AES-256-GCM` before hitting SQLite.
- **Multi-Tenant User Isolation**:
  All files, virtual folders, SFTP keys, and connected accounts are strictly scoped to `userId`.
