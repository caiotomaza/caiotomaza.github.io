/* ALECE Docs — Complete International English Pack (window.DOCS_EN) */
(function () {
  "use strict";

  window.DOCS_EN = {
    meta: {
      title: "ALECE — Official Documentation",
      description: "Complete ALECE documentation: financial concepts, installation, usage, Go/SQLite/Vue 3 architecture, Windows EXE build, Linux AppImage, and Docker Hub image."
    },
    ui: {
      summaries: ["Getting Started", "Code & Engineering", "Build & Distribution"],
      searchLabel: "Search documentation...",
      searchPlaceholder: "Search concepts, Go packages, EXE, AppImage, Docker...",
      copyMd: "Copy Markdown",
      tocTitle: "On this page",
      prevLabel: "Previous",
      nextLabel: "Next",
      vaultTitle: "Download for Vault Cianita",
      footerSpan: "ALECE · Free software under GNU GPL-3.0-only",
      footerLink: "Go to ALECE overview"
    },
    pages: {
      conceitos: {
        section: "Getting Started",
        title: "Concepts",
        html: [
          '<h1>Concepts</h1>',
          '<p class="docs-lead">ALECE\'s mental model to answer accurately how much money is free today, what is already committed this month, and what remains after settling all obligations.</p>',
          '<h2 id="posicao-vs-fluxo">Position is not cash flow</h2>',
          '<p>The most common mistake in personal spreadsheets and finance apps is adding the monthly paycheck on top of a balance that already received it. In ALECE, <strong>position</strong> and <strong>cash flow</strong> are separate quantities:</p>',
          '<ul>',
          '  <li><strong>Current balance (position):</strong> what exists right now across checking accounts, wallets, and cash on hand.</li>',
          '  <li><strong>Income (cash flow):</strong> explains where funds came from during the period (salary, freelance, yields).</li>',
          '  <li><strong>Expenses (cash flow):</strong> obligations and spending assigned to the month, grouped by purpose and predictability.</li>',
          '</ul>',
          '<div class="callout callout-tip">',
          '  <strong>Practical settlement example</strong>',
          '  Suppose you hold <strong>$5,000.00</strong> in cash and <strong>$3,200.00</strong> in open bills this month. When you pay a <strong>$1,500.00</strong> bill, your balance drops to <strong>$3,500.00</strong> and pending bills drop to <strong>$1,700.00</strong>. Your projected free balance after obligations stays at exactly <strong>$1,800.00</strong> — paying a bill changes cash and pending debt, not your net obligation.',
          '</div>',
          '<h2 id="classificacao-despesas">Expense classification</h2>',
          '<p>Every expense is classified along two axes so the dashboard shows what is fixed, what is flexible, and how much your emergency reserve should cover:</p>',
          '<table class="doc-table"><thead><tr><th>Purpose</th><th>Predictability</th><th>Role in calculations</th></tr></thead><tbody>',
          '  <tr><td><strong>Essential</strong></td><td>Predictable or Unpredictable</td><td>Forms the monthly baseline for the emergency reserve target (default: 9 months).</td></tr>',
          '  <tr><td><strong>Strategic</strong></td><td>Predictable or Unpredictable</td><td>Investments in career, education, tools, or long-term goals.</td></tr>',
          '  <tr><td><strong>Discretionary</strong></td><td>Predictable or Unpredictable</td><td>Leisure, dining out, and non-essential lifestyle spending.</td></tr>',
          '</tbody></table>',
          '<h2 id="cartoes-sem-duplicidade">Credit cards without double counting</h2>',
          '<p>Card purchases are recorded in the period they occur (or per installment), while paying the credit card statement settles the liability without counting the consumption a second time.</p>',
          '<h2 id="dados-ausentes-vs-zero">Missing data vs. $0.00</h2>',
          '<p>ALECE distinguishes between an account whose balance was explicitly recorded as <code>0.00</code> and an account that has not been updated yet, avoiding silent distortion in totals and reserve projections.</p>'
        ].join("\n")
      },
      sobre: {
        section: "Getting Started",
        title: "About the project",
        html: [
          '<h1>About the project</h1>',
          '<p class="docs-lead">ALECE is an open-source, self-hosted personal and household finance platform built to run locally on your machine or home server with zero telemetry.</p>',
          '<h2 id="filosofia">Principles &amp; license</h2>',
          '<ul>',
          '  <li><strong>Local-first sovereignty:</strong> your financial database is a standard SQLite file stored on disk under your control.</li>',
          '  <li><strong>Auditability:</strong> every calculation rule, migration, backup routine, and HTTP route is open and documented.</li>',
          '  <li><strong>License:</strong> distributed under <strong>GNU GPL-3.0-only</strong>.</li>',
          '</ul>',
          '<h2 id="stack-tecnica">Actual technical stack</h2>',
          '<table class="doc-table"><thead><tr><th>Layer</th><th>Technology</th><th>Responsibility</th></tr></thead><tbody>',
          '  <tr><td>Backend</td><td>Go (net/http)</td><td>Domain rules, exact integer/cent arithmetic, REST API, backup engine, embedded SPA serving.</td></tr>',
          '  <tr><td>Database</td><td>SQLite (WAL mode)</td><td>Single-file ACID persistence with versioned SQL migrations (<code>0001</code>–<code>0020</code>).</td></tr>',
          '  <tr><td>Frontend</td><td>Vue 3 + TypeScript + Vite</td><td>Reactive dashboard, forms, simulator, dark/light themes, compiled into static assets.</td></tr>',
          '  <tr><td>On-demand importer</td><td>Python (<code>tools/importador/</code>)</td><td>Isolated helper tool for parsing structured statements without bloating the Go server.</td></tr>',
          '</tbody></table>',
          '<h2 id="modos-execucao">Execution modes</h2>',
          '<p>The same Go + SQLite core runs in three modes: <strong>Windows Desktop (.exe)</strong>, <strong>Linux Desktop (AppImage)</strong>, and <strong>Continuous Server (Docker / NAS / ZimaOS)</strong>.</p>'
        ].join("\n")
      },
      instalacao: {
        section: "Getting Started",
        title: "Installation",
        html: [
          '<h1>Installation</h1>',
          '<p class="docs-lead">Run ALECE locally on Windows, Linux, or continuously on your NAS with Docker Compose.</p>',
          '<h2 id="escolher-ambiente">Choose your environment</h2>',
          '<div class="code-tabs" data-code-tabs><div class="ct-head"><button type="button" class="ct-tab is-active" data-tab="win">Windows</button><button type="button" class="ct-tab" data-tab="lin">Linux</button><button type="button" class="ct-tab" data-tab="doc">Docker / NAS</button><button type="button" class="code-copy-btn">Copy</button></div>',
          '<div class="ct-panel is-active" data-panel="win"><pre><code># Run the compiled desktop executable\n.\\ALECE.exe\n# Opens automatically in your browser at http://127.0.0.1:8080</code></pre></div>',
          '<div class="ct-panel" data-panel="lin"><pre><code>chmod +x ALECE-x86_64.AppImage\n./ALECE-x86_64.AppImage</code></pre></div>',
          '<div class="ct-panel" data-panel="doc"><pre><code>services:\n  alece:\n    image: caiotomaz/alece:latest\n    container_name: alece\n    restart: unless-stopped\n    ports:\n      - "8080:8080"\n    volumes:\n      - ./alece-data:/data</code></pre></div></div>',
          '<h2 id="detalhes-windows">Windows details</h2>',
          '<p>No external runtime required. The Windows executable starts the local Go server, creates the data directory if absent, and opens the dashboard in your default browser.</p>',
          '<h2 id="detalhes-linux">Linux details</h2>',
          '<p>Distributed as a portable <code>AppImage</code> that bundles the Go binary and frontend assets. Make it executable with <code>chmod +x</code> and launch directly.</p>',
          '<h2 id="detalhes-docker">Docker / NAS details</h2>',
          '<p>Map a persistent host directory to <code>/data</code> so your SQLite database, attachments, rotating backups, and logs survive container updates.</p>'
        ].join("\n")
      },
      "como-usar": {
        section: "Getting Started",
        title: "How to use",
        html: [
          '<h1>How to use</h1>',
          '<p class="docs-lead">A straightforward workflow to keep your monthly finances accurate in a few minutes per week.</p>',
          '<h2 id="primeiros-passos">Initial setup</h2>',
          '<ol><li>Create your financial profile and register checking accounts, wallets, and credit cards with their current balances.</li><li>Set your emergency reserve target in months (default: 9 months of essential expenses).</li><li>Review the initial overview to verify available balance vs. pending obligations.</li></ol>',
          '<h2 id="rotina-despesas">Tracking expenses</h2>',
          '<p>Record recurring bills at the start of the month and mark them paid as they settle. Unexpected costs go into the unpredictable bucket so your baseline stays clean.</p>',
          '<h2 id="investimentos-e-objetivos">Investments &amp; goals</h2>',
          '<p>Register investment accounts by institution and liquidity tier. ALECE tracks cumulative balances and automatically calculates how close you are to your emergency fund target.</p>',
          '<h2 id="backup-na-interface">Backups &amp; restore</h2>',
          '<p>Open <strong>Settings → Backup</strong> to trigger an on-demand <code>.zip</code> snapshot or restore from a previous archive. ALECE automatically creates a safety backup before applying any restore.</p>'
        ].join("\n")
      },
      codigo: {
        section: "Code & Engineering",
        title: "Code organization",
        html: [
          '<h1>Code organization</h1>',
          '<p class="docs-lead">Package-by-package architectural map of the ALECE repository across Go backend, SQLite storage, Python importer, and Vue 3 frontend.</p>',
          '<h2 id="arvore-repositorio">Directory structure</h2>',
          '<div class="code-block"><div class="cb-head"><span>Repository layout</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>alece/\n├── cmd/\n│   ├── server/          # HTTP server entrypoint &amp; desktop launcher\n│   └── installer/       # Windows installer / packaging helpers\n├── internal/\n│   ├── app/             # Use cases, orchestration, backup.go, updater\n│   ├── domain/          # Pure financial rules, money arithmetic, models\n│   ├── httpapi/         # REST handlers, middlewares, auth, SPA embed\n│   └── storage/sqlite/  # database.go, repositories, SQL migrations 0001..0020\n├── tools/importador/    # On-demand Python parser for structured documents\n└── web/src/             # Vue 3 + TypeScript + Vite SPA</code></pre></div>',
          '<h2 id="cmd-server-installer">Entrypoints (<code>cmd/</code>)</h2>',
          '<p><code>cmd/server</code> parses configuration flags and environment variables, initializes SQLite with WAL pragmas, applies pending migrations, schedules daily rotating backups, and starts the HTTP listener.</p>',
          '<h2 id="pacotes-dominio">Go domain core (<code>internal/</code>)</h2>',
          '<p>Domain packages remain decoupled from HTTP and SQLite. Monetary calculations use exact integer representation in cents to prevent floating-point drift across balances, installments, and projections.</p>',
          '<h2 id="camada-app-http">Orchestration &amp; HTTP API (<code>internal/app</code> and <code>internal/httpapi</code>)</h2>',
          '<p><code>internal/app</code> coordinates transactional workflows (settlements, transfers, backup/restore, audit logging). <code>internal/httpapi</code> exposes versioned JSON endpoints, validates payloads, enforces session/CSRF rules, and serves the compiled Vue SPA.</p>',
          '<h2 id="importador-python">Auxiliary Python importer (<code>tools/importador/</code>)</h2>',
          '<p>Runs strictly on demand as an isolated utility to parse external statements into normalized JSON/CSV payloads before review and import.</p>',
          '<h2 id="frontend-vue">Vue 3 + TypeScript frontend (<code>web/src/</code>)</h2>',
          '<p>Organized by views, reusable UI components, typed API clients, and composables. Built with Vite into static files embedded into the Go binary.</p>'
        ].join("\n")
      },
      fluxo: {
        section: "Code & Engineering",
        title: "How it works under the hood",
        html: [
          '<h1>How it works under the hood</h1>',
          '<p class="docs-lead">Request lifecycle, HTTP contract, exact arithmetic, security boundaries, and architectural trade-offs.</p>',
          '<h2 id="ciclo-requisicao">Request lifecycle</h2>',
          '<p>Browser requests hit Go\'s <code>net/http</code> router → logging &amp; recovery middleware → authentication &amp; CSRF guard → JSON handler → application service → SQLite repository inside an explicit transaction → structured JSON response.</p>',
          '<h2 id="contrato-http">HTTP route contract &amp; security</h2>',
          '<p>All mutating routes validate input schemas, return explicit HTTP status codes (<code>400</code>, <code>401</code>, <code>409</code>, <code>422</code>), and avoid leaking internal stack traces.</p>',
          '<h2 id="dinheiro-e-idempotencia">Exact arithmetic &amp; idempotency</h2>',
          '<p>Values are stored and summed as integer cents. Settlement and recurring generation routines check idempotency keys so retries never duplicate transactions.</p>',
          '<h2 id="seguranca-e-auditoria">Authentication, encryption &amp; audit</h2>',
          '<p>Password hashes use modern memory-hard hashing, sessions use <code>HttpOnly</code> cookies, and operational events write to append-only log files formatted as <code>YYYY-MM-DD-HH-MM.log</code>.</p>',
          '<h2 id="importacao-sob-demanda">Isolated on-demand import</h2>',
          '<p>Heavy document parsing runs outside the always-on Go process, keeping steady-state RAM usage minimal on low-power NAS hardware.</p>',
          '<h2 id="avaliacao-arquitetural">Architectural review &amp; trade-offs</h2>',
          '<p><strong>Strengths:</strong> single binary deployment, zero external database daemon, atomic file backups, and deterministic cent arithmetic. <strong>Trade-off:</strong> SQLite single-writer model is ideal for personal/household workloads, not high-concurrency multi-tenant SaaS.</p>',
          '<h2 id="ciclo-desktop-updater">Desktop lifecycle &amp; version checker</h2>',
          '<p>In desktop mode, ALECE binds to localhost, opens the browser automatically, and optionally checks GitHub releases without sending telemetry.</p>'
        ].join("\n")
      },
      banco: {
        section: "Code & Engineering",
        title: "SQLite Database & Backup",
        html: [
          '<h1>SQLite Database &amp; Backup</h1>',
          '<p class="docs-lead">PRAGMA tuning, data directory layout, repositories, versioned migrations, and the rotating ZIP backup engine.</p>',
          '<h2 id="sqlite-pragmas">Driver, PRAGMAs &amp; pool (<code>database.go</code>)</h2>',
          '<p>ALECE configures <code>PRAGMA journal_mode=WAL</code>, <code>PRAGMA foreign_keys=ON</code>, <code>PRAGMA busy_timeout=5000</code>, and <code>PRAGMA synchronous=NORMAL</code> to guarantee referential integrity and smooth concurrent reads.</p>',
          '<h2 id="layout-dados">Data folder structure</h2>',
          '<div class="code-block"><div class="cb-head"><span>Data directory</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>data/\n├── alece.db            # Primary SQLite database (WAL)\n├── attachments/        # Receipts &amp; uploaded files\n├── backups/            # Daily rotating .zip backups (3-day retention)\n└── logs/               # Append-only logs (YYYY-MM-DD-HH-MM.log)</code></pre></div>',
          '<h2 id="repositorios-sqlite">SQLite repositories (<code>internal/storage/sqlite/</code>)</h2>',
          '<p>Each aggregate (accounts, income, expenses, cards, investments, goals, settings) has a dedicated repository with parameterized queries and explicit transaction propagation.</p>',
          '<h2 id="migracoes-sql">Versioned SQL migrations (<code>0001</code> to <code>0020</code>)</h2>',
          '<p>Migrations run automatically at startup in strict numeric order inside transactions, recording applied versions in the schema history table.</p>',
          '<h2 id="politica-backup">ZIP Backup &amp; Restore Engine (<code>internal/app/backup.go</code>)</h2>',
          '<p>Creates consistent SQLite snapshots bundled with attachments and a SHA-256 manifest inside a <code>.zip</code> archive. Daily backups rotate automatically keeping the latest <strong>3 days</strong>, and every restore creates a mandatory pre-restore safety snapshot first.</p>'
        ].join("\n")
      },
      "build-windows": {
        section: "Build & Distribution",
        title: "Build Windows EXE",
        html: [
          '<h1>Build Windows EXE</h1>',
          '<p class="docs-lead">How to compile the standalone Windows executable bundling both the Go server and Vue 3 frontend.</p>',
          '<h2 id="prerequisitos-win">Prerequisites</h2>',
          '<ul><li>Go 1.23+</li><li>Node.js 20+ and npm</li><li>Git</li></ul>',
          '<h2 id="executar-build-win">Build the executable</h2>',
          '<div class="code-block"><div class="cb-head"><span>PowerShell</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>cd web &amp;&amp; npm ci &amp;&amp; npm run build\ncd ..\ngo build -ldflags="-s -w" -o dist/ALECE.exe ./cmd/server</code></pre></div>',
          '<h2 id="resultado-win">Output &amp; behavior</h2>',
          '<p>Produces a self-contained <code>dist/ALECE.exe</code> binary with embedded frontend assets that starts cleanly without requiring Node.js or external DLLs.</p>'
        ].join("\n")
      },
      "build-linux": {
        section: "Build & Distribution",
        title: "Build Linux AppImage",
        html: [
          '<h1>Build Linux AppImage</h1>',
          '<p class="docs-lead">Packaging ALECE as a portable Linux AppImage for desktop distributions.</p>',
          '<h2 id="prerequisitos-linux">Prerequisites</h2>',
          '<ul><li>Go 1.23+, Node.js 20+, and <code>appimagetool</code></li></ul>',
          '<h2 id="executar-build-linux">Run the packaging script</h2>',
          '<div class="code-block"><div class="cb-head"><span>Bash</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>cd web &amp;&amp; npm ci &amp;&amp; npm run build\ncd ..\nCGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -ldflags="-s -w" -o AppDir/usr/bin/alece ./cmd/server\nappimagetool AppDir dist/ALECE-x86_64.AppImage</code></pre></div>',
          '<h2 id="testar-appimage">Test the generated file</h2>',
          '<div class="code-block"><div class="cb-head"><span>Bash</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>chmod +x dist/ALECE-x86_64.AppImage\n./dist/ALECE-x86_64.AppImage</code></pre></div>'
        ].join("\n")
      },
      "build-docker": {
        section: "Build & Distribution",
        title: "Docker & Docker Hub",
        html: [
          '<h1>Docker &amp; Docker Hub</h1>',
          '<p class="docs-lead">Build the multi-stage container image, publish to Docker Hub, and update ALECE on your NAS or ZimaOS.</p>',
          '<h2 id="build-local-docker">Local image build</h2>',
          '<div class="code-block"><div class="cb-head"><span>Bash / PowerShell</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>docker build -t caiotomaz/alece:latest .</code></pre></div>',
          '<h2 id="publicar-docker-hub">Publish to Docker Hub</h2>',
          '<div class="code-block"><div class="cb-head"><span>Bash / PowerShell</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>docker login\ndocker push caiotomaz/alece:latest</code></pre></div>',
          '<h2 id="deploy-nas">Update on NAS / ZimaOS</h2>',
          '<div class="code-block"><div class="cb-head"><span>Bash</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>docker compose pull\ndocker compose up -d</code></pre></div>'
        ].join("\n")
      }
    }
  };
})();
