/* Cianita Docs — Complete International English Pack (window.DOCS_EN) */
(function () {
  "use strict";

  window.DOCS_EN = {
    meta: {
      title: "Cianita — Official Documentation",
      description: "Complete Cianita technical documentation: concepts, NAS installation, usage, Laravel 13 / PHP 8.4 / FrankenPHP / Vue 3 / CodeMirror 6 architecture, AES-256-GCM encryption, PostgreSQL 17, Redis 7, backups, and plug-and-play YAML."
    },
    ui: {
      summaries: ["Getting Started", "Code & Engineering", "Build & Distribution"],
      searchLabel: "Search documentation...",
      searchPlaceholder: "Search concepts, ACL, AES-256-GCM, FrankenPHP, PostgreSQL...",
      copyMd: "Copy Markdown",
      tocTitle: "On this page",
      prevLabel: "Previous",
      nextLabel: "Next",
      vaultTitle: "Download for Vault Cianita",
      footerSpan: "Cianita · Free software under AGPL-3.0-only",
      footerLink: "Go to Cianita overview"
    },
    pages: {
      conceitos: {
        section: "Getting Started",
        title: "Concepts",
        html: [
          '<h1>Concepts</h1>',
          '<p class="docs-lead">How Cianita organizes private knowledge into vaults, logical folders, versioned Markdown notes, cross-note links, and granular ACL sharing.</p>',
          '<div class="callout callout-simple">',
          '  <strong>In plain English — what is a vault?</strong>',
          '  Think of each <strong>vault</strong> as a separate binder with its own lock. Inside it you create folders, write plain-text Markdown notes, connect ideas together, and store attachments. If you want to share one folder with someone, you grant access to <em>only that folder</em> — the rest of the binder stays invisible.',
          '</div>',
          '<h2 id="modelo-conhecimento">Vaults, logical folders &amp; notes</h2>',
          '<ul>',
          '  <li><strong>Personal space (<code>PersonalSpace</code>):</strong> logical root for each account, grouping owned vaults and tracking storage quota.</li>',
          '  <li><strong>Vault (<code>Vault</code>):</strong> top-level isolation boundary. Can stay private or delegate specific folders via ACL.</li>',
          '  <li><strong>Logical folder (<code>Folder</code>):</strong> hierarchical tree normalized by <code>FolderNames</code>, decoupled from physical disk paths (moving a folder or note never rewrites encrypted blobs or breaks IDs).</li>',
          '  <li><strong>Note &amp; revisions (<code>Note</code> / <code>NoteRevision</code>):</strong> every save writes an immutable revision with SHA-256 digest and optimistic version check, giving full history and concurrent-edit safety.</li>',
          '</ul>',
          '<h2 id="compartilhamento-acl">Group sharing &amp; ACL</h2>',
          '<p>Permissions follow an additive subtree ACL model: access granted to a parent folder inherits predictably downward, while revoking access takes effect immediately.</p>',
          '<h2 id="links-e-grafo">Connections &amp; knowledge graph</h2>',
          '<p>Wiki-style links between notes are indexed into backlinks and a visual graph without exposing notes outside the user\'s ACL boundary.</p>',
          '<h2 id="arquivos-criptografados">Originals &amp; encryption at rest</h2>',
          '<p>Note bodies and stored attachments are encrypted before touching disk using <code>AES-256-GCM</code> with keys derived via <code>HKDF-SHA256</code> from <code>APP_KEY</code>.</p>'
        ].join("\n")
      },
      sobre: {
        section: "Getting Started",
        title: "About the project",
        html: [
          '<h1>About the project</h1>',
          '<p class="docs-lead">Cianita is an open-source, self-hosted web platform engineered primarily to run on a NAS (such as ZimaOS, TrueNAS, Unraid, or a Linux home server) and be accessed through any modern browser.</p>',
          '<h2 id="estagio-e-licenca">Current stage &amp; license</h2>',
          '<p>Distributed as free software under <strong>AGPL-3.0-only</strong>, with a public Docker Hub image (<code>caiotomaz/cianita:latest</code>) ready for plug-and-play NAS deployment.</p>',
          '<h2 id="stack-tecnica">Verified technical stack</h2>',
          '<table class="doc-table"><thead><tr><th>Layer</th><th>Technology</th><th>Role</th></tr></thead><tbody>',
          '  <tr><td>Application runtime</td><td>PHP 8.4 + Laravel 13 + FrankenPHP + Caddy</td><td>HTTP server, domain services, ACL enforcement, encryption, queue &amp; scheduler.</td></tr>',
          '  <tr><td>Primary database</td><td>PostgreSQL 17</td><td>ACID storage for users, vaults, folders, note metadata, revisions, ACLs, and journal.</td></tr>',
          '  <tr><td>Cache &amp; queues</td><td>Redis 7</td><td>Session store, cache, background worker queues, and rate limiting.</td></tr>',
          '  <tr><td>Frontend</td><td>Vue 3 + CodeMirror 6 + Vite</td><td>Three-mode Markdown editor (Split, Edit, Read), tree navigation, graph, and dark/light themes.</td></tr>',
          '</tbody></table>'
        ].join("\n")
      },
      instalacao: {
        section: "Getting Started",
        title: "Installation",
        html: [
          '<h1>Installation</h1>',
          '<p class="docs-lead">Cianita was designed to run on a NAS as a self-hosted web application using the public Docker Hub image <code>caiotomaz/cianita:latest</code>.</p>',
          '<h2 id="opcoes-instalacao">How to deploy</h2>',
          '<p>The fastest path is copying the plug-and-play <code>compose.yaml</code> from the <strong>NAS &amp; Plug-and-Play YAML</strong> page into ZimaOS, Portainer, Dockge, or your NAS Docker Compose manager. It brings up Cianita, PostgreSQL 17, Redis 7, the queue worker, and the scheduler together.</p>',
          '<div class="code-block"><div class="cb-head"><span>Quick start on NAS</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>docker compose pull\ndocker compose up -d</code></pre></div>',
          '<h2 id="primeiro-acesso">First access &amp; persistence</h2>',
          '<p>Open <code>http://&lt;your-nas-ip&gt;:8080</code> in your browser (or your reverse proxy HTTPS URL), create your administrator account, and ensure your PostgreSQL, Redis, and encrypted storage volumes are mapped to persistent NAS storage. Keep a safe offline copy of <code>APP_KEY</code>.</p>'
        ].join("\n")
      },
      "como-usar": {
        section: "Getting Started",
        title: "How to use",
        html: [
          '<h1>How to use</h1>',
          '<p class="docs-lead">Day-to-day workflow for organizing vaults, editing in Markdown, managing revisions, and keeping backups safe.</p>',
          '<h2 id="rotina-diaria">Recommended workflow</h2>',
          '<ol><li>Create dedicated vaults by domain (personal, work, infrastructure, study).</li><li>Use the three-mode CodeMirror 6 editor to switch instantly between Split, Edit, and Read views.</li><li>Link related notes to build backlinks and navigate your knowledge graph.</li></ol>',
          '<h2 id="importacao-exportacao">Import, export &amp; trash</h2>',
          '<p>Import Markdown folders or ZIP archives directly into a vault, export clean Markdown vaults at any time, and recover deleted notes from the trash before permanent purge.</p>',
          '<h2 id="seguranca-conta">Account security &amp; backups</h2>',
          '<p>Enable strong passwords, review active sessions, and pair automated database + storage backups with an offline copy of your <code>APP_KEY</code>.</p>'
        ].join("\n")
      },
      codigo: {
        section: "Code & Engineering",
        title: "Code organization",
        html: [
          '<h1>Code organization</h1>',
          '<p class="docs-lead">Full layout of the Cianita repository across Laravel 13 backend services, middleware, Artisan commands, and the Vue 3 + CodeMirror 6 frontend.</p>',
          '<h2 id="arvore-repositorio">Directory structure</h2>',
          '<div class="code-block"><div class="cb-head"><span>Repository layout</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>cianita/\n├── app/\n│   ├── Console/Commands/  # Maintenance, backup &amp; recovery Artisan commands\n│   ├── Http/              # Controllers, FormRequests, Middlewares (CSP, ACL)\n│   ├── Models/            # Eloquent models (Vault, Folder, Note, NoteRevision...)\n│   └── Services/          # StorageCipher, Journal, ACL, Import/Export\n├── database/migrations/   # 18 versioned PostgreSQL migrations\n├── resources/js/          # Vue 3 SPA + CodeMirror 6 editor\n└── docker/                # FrankenPHP + Caddy config &amp; multi-stage Dockerfile</code></pre></div>',
          '<h2 id="controllers-middlewares">Controllers &amp; Middlewares (<code>app/Http/</code>)</h2>',
          '<p>Controllers stay thin, delegating validation to FormRequests and business rules to domain services. Security middlewares inject per-request CSP nonces, strict headers, and subtree ACL checks.</p>',
          '<h2 id="servicos-dominio">Domain services (<code>app/Services/</code>)</h2>',
          '<p>Encapsulate two-phase durable note writes, <code>StorageCipher</code> encryption/decryption, optimistic locking (HTTP 409), ACL resolution, and vault ZIP import/export.</p>',
          '<h2 id="comandos-artisan">Artisan commands (<code>app/Console/Commands/</code>)</h2>',
          '<p>Provide repeatable CLI routines for journal verification, scheduled backups, garbage collection, and recovery drills.</p>',
          '<h2 id="frontend-vue">Vue 3 + CodeMirror 6 frontend (<code>resources/js/</code>)</h2>',
          '<p>Reactive workspace featuring the three-mode Markdown editor, folder tree, instant search, revision viewer, and light/dark themes.</p>'
        ].join("\n")
      },
      fluxo: {
        section: "Code & Engineering",
        title: "How it works under the hood",
        html: [
          '<h1>How it works under the hood</h1>',
          '<p class="docs-lead">Two-phase durable writes, authenticated encryption at rest, HTTP security headers, and architectural trade-offs.</p>',
          '<h2 id="escrita-duravel">Two-phase writes &amp; note journal</h2>',
          '<p>Every note save verifies the client\'s expected version against PostgreSQL. If another tab saved a newer revision, the server rejects with <code>HTTP 409 Conflict</code> instead of silently overwriting. Accepted writes persist the encrypted payload, record an immutable <code>NoteRevision</code>, and append an entry to the transactional journal.</p>',
          '<h2 id="criptografia-storage">Authenticated encryption at rest (<code>StorageCipher.php</code>)</h2>',
          '<p>Derives domain-separated subkeys using <code>HKDF-SHA256</code> from <code>APP_KEY</code> and encrypts payloads with <code>AES-256-GCM</code>, validating integrity tags on every read to detect tampering or corruption.</p>',
          '<h2 id="seguranca-http">HTTP headers, nonce CSP &amp; sessions</h2>',
          '<p>FrankenPHP + Caddy serve strict security headers, per-request Content Security Policy nonces, <code>HttpOnly</code>/<code>SameSite</code> cookies, and CSRF protection.</p>',
          '<h2 id="avaliacao-arquitetural">Architectural review &amp; trade-offs</h2>',
          '<p><strong>Strengths:</strong> strong encryption at rest, multi-user subtree ACLs, immutable revision history, and reliable PostgreSQL + Redis concurrency. <strong>Trade-off:</strong> requires PostgreSQL and Redis containers, making it ideal for NAS/Docker rather than a single-file desktop binary.</p>'
        ].join("\n")
      },
      banco: {
        section: "Code & Engineering",
        title: "PostgreSQL, Redis & Backup",
        html: [
          '<h1>PostgreSQL, Redis &amp; Backup</h1>',
          '<p class="docs-lead">Relational schema migrations, Redis queue/scheduler topology, and backup/recovery contracts.</p>',
          '<h2 id="migracoes-postgres">PostgreSQL migrations (18 files)</h2>',
          '<p>Covers users, personal spaces, vaults, normalized folder trees, notes, immutable revisions, attachments, links/backlinks, groups, subtree ACL grants, audit logs, and the write journal.</p>',
          '<h2 id="redis-e-filas">Redis 7, worker &amp; scheduler</h2>',
          '<p>Redis powers low-latency sessions, caching, and background jobs (link indexing, cleanup, scheduled backups) processed by dedicated worker and scheduler containers sharing the same Cianita image.</p>',
          '<h2 id="contratos-backup">Backup &amp; recovery contracts</h2>',
          '<p>A valid recovery requires three consistent pieces: (1) PostgreSQL dump, (2) encrypted storage volume, and (3) the exact <code>APP_KEY</code> used to encrypt them. Never commit <code>APP_KEY</code> to version control.</p>'
        ].join("\n")
      },
      "deploy-nas": {
        section: "Build & Distribution",
        title: "NAS & Plug-and-Play YAML",
        html: [
          '<h1>NAS &amp; Plug-and-Play YAML</h1>',
          '<p class="docs-lead">Cianita is built first and foremost for NAS environments (ZimaOS, TrueNAS, Unraid, Synology, or Linux home servers) using the public image <code>caiotomaz/cianita:latest</code>.</p>',
          '<h2 id="yaml-plug-and-play">Plug-and-play YAML (<code>compose.yaml</code>)</h2>',
          '<p>Copy and paste this stack into your NAS Compose manager, replace <code>APP_KEY</code> and database passwords with your own generated secrets, and start the stack:</p>',
          '<div class="code-block"><div class="cb-head"><span>compose.yaml</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>services:\n  cianita:\n    image: caiotomaz/cianita:latest\n    container_name: cianita-app\n    restart: unless-stopped\n    ports:\n      - "8080:8080"\n    environment:\n      APP_ENV: production\n      APP_DEBUG: "false"\n      APP_URL: http://localhost:8080\n      APP_KEY: base64:REPLACE_WITH_YOUR_32_BYTE_KEY\n      TZ: America/Fortaleza\n      DB_CONNECTION: pgsql\n      DB_HOST: postgres\n      DB_PORT: 5432\n      DB_DATABASE: cianita\n      DB_USERNAME: cianita\n      DB_PASSWORD: change_me_strong_password\n      REDIS_HOST: redis\n      REDIS_PORT: 6379\n    volumes:\n      - cianita_storage:/app/storage/app\n    depends_on:\n      postgres:\n        condition: service_healthy\n      redis:\n        condition: service_healthy\n\n  postgres:\n    image: postgres:17-alpine\n    container_name: cianita-postgres\n    restart: unless-stopped\n    environment:\n      POSTGRES_DB: cianita\n      POSTGRES_USER: cianita\n      POSTGRES_PASSWORD: change_me_strong_password\n    volumes:\n      - cianita_pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U cianita -d cianita"]\n      interval: 10s\n      timeout: 5s\n      retries: 5\n\n  redis:\n    image: redis:7-alpine\n    container_name: cianita-redis\n    restart: unless-stopped\n    volumes:\n      - cianita_redis:/data\n    healthcheck:\n      test: ["CMD", "redis-cli", "ping"]\n      interval: 10s\n      timeout: 5s\n      retries: 5\n\nvolumes:\n  cianita_storage:\n  cianita_pgdata:\n  cianita_redis:</code></pre></div>',
          '<h2 id="atualizar-no-nas">Start, access &amp; update</h2>',
          '<div class="code-block"><div class="cb-head"><span>NAS terminal</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>docker compose pull\ndocker compose up -d</code></pre></div>',
          '<h2 id="drills-recuperacao">Recovery drills &amp; rollback</h2>',
          '<p>Test restoring a PostgreSQL dump + encrypted storage snapshot in an isolated test stack periodically to verify that your <code>APP_KEY</code> and backup archives decrypt cleanly.</p>'
        ].join("\n")
      },
      "build-docker": {
        section: "Build & Distribution",
        title: "Docker Build & Docker Hub",
        html: [
          '<h1>Docker Build &amp; Docker Hub</h1>',
          '<p class="docs-lead">Multi-stage image architecture and commands to build and push <code>caiotomaz/cianita:latest</code>.</p>',
          '<h2 id="estagios-dockerfile"><code>Dockerfile</code> stages</h2>',
          '<ol><li><strong>Frontend builder (Node):</strong> compiles Vue 3 + CodeMirror 6 assets with Vite.</li><li><strong>Composer builder:</strong> installs production PHP dependencies without dev packages.</li><li><strong>Runtime (FrankenPHP + Caddy):</strong> combines PHP 8.4, compiled assets, and Caddy server in a lean production image.</li></ol>',
          '<h2 id="publicar-docker-hub">Local build &amp; push to Docker Hub</h2>',
          '<div class="code-block"><div class="cb-head"><span>PowerShell / Bash</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>docker build -t caiotomaz/cianita:latest .\ndocker push caiotomaz/cianita:latest</code></pre></div>'
        ].join("\n")
      },
      "build-local": {
        section: "Build & Distribution",
        title: "Test on Windows or Linux",
        html: [
          '<h1>Test on Windows or Linux</h1>',
          '<p class="docs-lead">Cianita is designed for NAS deployment, not as a native desktop app. If you want to test or develop locally on Windows or Linux, run the same Docker Compose stack.</p>',
          '<h2 id="requisitos-teste-win">Testing on Windows (Docker Desktop + WSL 2)</h2>',
          '<p>Requirements: Windows 10/11 with <strong>WSL 2</strong> enabled and <strong>Docker Desktop</strong> running. Save the plug-and-play <code>compose.yaml</code> in a folder and run:</p>',
          '<div class="code-block"><div class="cb-head"><span>PowerShell</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>docker compose up -d</code></pre></div>',
          '<h2 id="requisitos-teste-linux">Testing on Linux (Docker Engine + Compose)</h2>',
          '<p>Requirements: Docker Engine and the <code>docker compose</code> plugin. Start the stack with the exact same command and open <code>http://localhost:8080</code>.</p>',
          '<h2 id="testes-e-qualidade">Development test suite</h2>',
          '<div class="code-block"><div class="cb-head"><span>Bash</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>docker compose exec cianita php artisan test</code></pre></div>'
        ].join("\n")
      }
    }
  };
})();
