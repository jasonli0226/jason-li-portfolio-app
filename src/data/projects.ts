export type ProjectCategory = 'agentic' | 'aiot' | 'mlops' | 'devtools'

export type Project = {
  title: string
  category: ProjectCategory
  bullets: string[]
  badges: string[]
  github?: string
  award?: string
  featured?: boolean
  /** One-line description used in the compact list for non-featured projects. */
  summary?: string
}

export const projects: Project[] = [
  {
    title: 'jas-agent: Coding-Agent Harness in Go with Verifiable Receipts',
    category: 'agentic',
    featured: true,
    github: 'https://github.com/jasonli0226/jas-agent',
    badges: ['Go', 'Coding Agent', 'Sandbox', 'JSONL Audit', 'CLI', 'CI'],
    bullets: [
      'Current primary focus — a single static Go binary with two doors: interactive inline TUI chat when you drive, and headless CI-friendly jas run with stable exit codes and JSONL receipts when scripts, CI, or another agent takes the wheel.',
      'Built OS-level shell sandboxing (bwrap/Landlock on Linux, Seatbelt on macOS), configurable approval ladders, named profiles (such as --profile reviewer --read-only), and JSON Schema-validated --output-schema replies.',
      'Designed tamper-evident session logs (jas receipt verify), multi-provider LLM routing (OpenRouter, Anthropic, OpenAI, DeepSeek, Ollama), and portable agent skill discovery.',
    ],
  },
  {
    title:
      'Clawix: Open-Source Self-Hosted Multi-Agent AI Orchestration Platform',
    category: 'agentic',
    featured: true,
    github: 'https://github.com/ClawixAI/clawix',
    badges: ['TypeScript', 'Docker', 'Multi-Agent', 'RBAC', 'LLM', 'MCP'],
    bullets: [
      'Self-hosted multi-agent orchestration running isolated agent swarms in Docker containers with RBAC, token governance, immutable audit logging, and multi-channel support.',
      'Pluggable skill registry with approval workflows, multi-turn context retention, tool calling, and multi-LLM provider support for zero-trust enterprise GenAI.',
    ],
  },
  {
    title: 'harness-forge: Paired Sandboxed Evaluation Runner for Agent Skills',
    category: 'agentic',
    featured: true,
    github: 'https://github.com/jasonli0226/harness-forge',
    badges: ['Python', 'bwrap', 'Evaluation', 'Agent Skills', 'Bootstrap CI'],
    bullets: [
      'Runs coding agents headlessly inside network-isolated bwrap sandboxes across 34 planted-bug Python tasks — with and without a skill — to measure whether a skill actually helps smaller, cheaper models.',
      'Cheat-resistant clean-tree grading against hidden tests (blocking test edits and asserting collected test counts), paired bootstrap confidence intervals, and pre-registered stop gates.',
    ],
  },
  {
    title: 'mocksmith: Schema-Driven Synthetic Data & Dataset Anonymizer',
    category: 'devtools',
    featured: true,
    github: 'https://github.com/jasonli0226/mocksmith',
    badges: ['Rust', 'MCP', 'PyO3', 'NAPI-RS', 'Parquet', 'FPE'],
    bullets: [
      'Pure-Rust library, CLI, stdio MCP server, and native Python/Node.js/WASM toolkit generating deterministic mock data from JSON Schema, OpenAPI 3.0/3.1, SQL DDL, or inferred CSV/JSON/Parquet samples.',
      'Anonymizes real datasets without breaking formats or cross-file joins using keyed HMAC-SHA256 pseudonymization and bijective NIST SP 800-38G FF1-AES256 format-preserving encryption.',
    ],
  },
  {
    title: 'rag-playground: Five-Way RAG Benchmark & Teaching Workbench',
    category: 'agentic',
    github: 'https://github.com/jasonli0226/rag-playground',
    summary:
      'Runs the same questions through naive, reranking, hybrid RRF, GraphRAG, and agentic retrieval side by side over 15 deep-learning papers with gold-evidence scoring and a local UI.',
    badges: ['Python', 'pgvector', 'BM25', 'GraphRAG', 'RAG'],
    bullets: [
      'Implements pgvector dense indexing, cross-encoder reranking, BM25 + Reciprocal Rank Fusion, entity-graph neighborhood traversal, and a multi-hop agentic controller with a shared gold-evidence scoring harness.',
    ],
  },
  {
    title: 'semantic-state: On-Device Semantic State Ranking for React',
    category: 'agentic',
    github: 'https://github.com/jasonli0226/semantic-state',
    summary:
      'Experimental React library (useSemantic / useSimilar hooks) ranking state by meaning on-device via Web Worker embeddings (transformers.js), commit policy, and multi-interest lanes.',
    badges: ['TypeScript', 'React', 'Web Worker', 'transformers.js', 'Embeddings'],
    bullets: [
      'Published experimental npm package (semantic-state) providing on-device semantic ranking for React without a server, LLM, or API key.',
    ],
  },
  {
    title: 'research-factory: Cited, Red-Teamed Research Proposals',
    category: 'agentic',
    github: 'https://github.com/jasonli0226/research-factory',
    summary:
      'Multi-agent pipeline turning a research brief into a cited, red-teamed, rubric-scored solution proposal with every quote verified against its source URL.',
    badges: ['TypeScript', 'Multi-Agent', 'Citation Verification'],
    bullets: [
      'Agent pipeline that turns a research brief into a cited, red-teamed, rubric-scored solution proposal. Quotes are checked against their source URLs.',
    ],
  },
  {
    title: 'lesson-design-skill: Agent Workflow for Research-Backed Courses',
    category: 'agentic',
    github: 'https://github.com/jasonli0226/lesson-design-skill',
    summary:
      'Agent skills for building research-backed technical lessons: learner intake, outline gate, sourced research, SVG diagrams, HTML publishing, and an independent reviewer gate.',
    badges: ['Agent Skills', 'Claude Code', 'pi', 'jas-agent', 'Education'],
    bullets: [
      'End-to-end instructional design workflow for Claude Code, pi, and jas-agent with independent review gates and reproducible HTML publishing.',
    ],
  },
  {
    title: 'deep-learning-fundamentals: First-Principles MIT Curriculum',
    category: 'agentic',
    github: 'https://github.com/jasonli0226/deep-learning-fundamentals',
    summary:
      'Research-backed open MIT learning path covering derivatives, neurons, loss, gradient descent, and backpropagation — built to learn well enough to explain with worked numeric examples.',
    badges: ['Deep Learning', 'Python', 'PyTorch', 'NumPy', 'MIT'],
    bullets: [
      'Motivation-first deep learning curriculum authored and reviewed with lesson-design-skill, running CPU-only with worked numeric examples and cited primary sources.',
    ],
  },
  {
    title:
      'AI-Powered Psychological Analysis Platform for Video Consultation Sessions',
    category: 'agentic',
    summary:
      'Multi-modal AI pipeline for healthcare mentoring: Whisper transcription, posture analysis, LLM assessment and automated PDF reports.',
    badges: [
      'Next.js',
      'FastAPI',
      'PostgreSQL',
      'MinIO',
      'Whisper',
      'Computer Vision',
      'Health-Tech',
    ],
    bullets: [
      'Architected end-to-end multi-modal AI data pipeline and Agentic AI orchestration platform for healthcare/psychological mentoring: integrated Whisper transcription, computer vision (posture analysis), LLM psychological assessment, speaker diarization, and automated PDF report generation.',
      'Built secure, role-based full-stack architecture (Next.js + FastAPI + PostgreSQL + MinIO + Docker) with governed data flows, supporting healthcare providers and AI-generated insights.',
    ],
  },
  {
    title: 'SkillBench: Deterministic Benchmark for AI Agent Error Recovery',
    category: 'agentic',
    summary:
      'Deterministic benchmark for AI agent error recovery across multi-step MCP tool interactions.',
    badges: ['Go', 'LLM', 'MCP', 'Benchmarking', 'Evaluation'],
    bullets: [
      'Designed the first deterministic benchmark for AI agent error recovery — composite Error Recovery Score (ERS) quantifying fault detection, recovery quality, success, and cascade prevention across multi-step MCP tool interactions.',
      'Added Phase 2 metrics for Strategic Tool Evaluation (STEV) and Cost-Normalized Accuracy (CNA), exposing up to 50x cost variation between LLMs at equivalent task accuracy to drive governance-led model selection for enterprise Agentic AI.',
    ],
  },
  {
    title: 'ctx: AI Context Builder for LLM Coding Assistants',
    category: 'agentic',
    summary:
      'CLI that assembles the most relevant codebase context for LLM coding assistants via call-graph traversal and relevance scoring.',
    badges: ['Go', 'LLM', 'Static Analysis', 'Developer Tooling'],
    bullets: [
      'Built a CLI that assembles the most relevant codebase context for LLM coding assistants via import analysis, call-graph traversal, and relevance scoring — improving agent output quality while reducing token cost.',
      'Integrated Git diff mode for PR review workflows and multi-format output (text, JSON, tree) for both human and programmatic consumption.',
    ],
  },
  {
    title:
      'Analysis of Industrial Machine Vibration Using Multi-Modal Data Fusion and Transformer',
    category: 'aiot',
    summary:
      'Multi-modal data fusion with Transformers, EMD and GAF for predictive maintenance in industrial IoT.',
    award: 'Best Paper Award – NCTA 2024',
    badges: ['PyTorch', 'Transformer', 'EMD', 'GAF', 'IoT'],
    bullets: [
      'Designed and implemented multi-modal data ingestion and fusion architecture using Transformers, Empirical Mode Decomposition, and Gramian Angular Field for predictive maintenance in industrial IoT environments.',
    ],
  },
  {
    title:
      'LUCID: Resolving Attribution Diffusion in Explainable AI for PCA-Reduced Feature Spaces',
    category: 'aiot',
    summary:
      'Post-hoc XAI method for PCA-reduced industrial vibration data, improving diagnostic precision by 18%.',
    award: 'HKIE Paper 2026',
    badges: ['XAI', 'SHAP', 'PCA', 'Explainability'],
    bullets: [
      'Developed novel post-hoc XAI method (LUCID) to improve diagnostic precision by 18% in PCA-reduced industrial vibration data, enhancing model governance and explainability.',
    ],
  },
  {
    title: 'logstats-cli: High-Performance Log Analysis for IoT & Edge',
    category: 'aiot',
    summary:
      'Lightweight log analysis CLI for IoT and edge devices, with anomaly detection and live alerting.',
    badges: ['Go', 'IoT', 'Edge Computing', 'Observability'],
    bullets: [
      'Built a lightweight, low-resource log analysis CLI tailored for IoT devices and edge deployments — multi-format parsing (JSON/Lines/Syslog/CLF), real-time statistics, anomaly detection, and live alerting via webhook, Slack, and Telegram.',
      'Optimized for Raspberry Pi and Mini-PC targets with a minimal-memory mode and IoT-specific presets for device health patterns (battery, temperature, connectivity).',
    ],
  },
  {
    title: 'librechat-wren-demo: One-Command Text-to-SQL Data Assistant',
    category: 'mlops',
    github: 'https://github.com/jasonli0226/librechat-wren-demo',
    summary:
      'One-command "ChatGPT for your data": LibreChat + Wren AI MCP text-to-SQL over a retail Postgres warehouse with SearXNG search and chart artifacts in Docker Compose.',
    badges: ['Docker Compose', 'MCP', 'Wren AI', 'PostgreSQL', 'Text-to-SQL'],
    bullets: [
      'Full Docker Compose GenBI stack pairing LibreChat with Wren AI MCP semantic-layer text-to-SQL over PostgreSQL and interactive chart artifacts.',
    ],
  },
  {
    title:
      'MLOps Template: Production-Ready ML Lifecycle Reference Architecture',
    category: 'mlops',
    summary:
      'Production-ready MLOps reference architecture covering the full ML lifecycle in one Docker Compose stack.',
    github: 'https://github.com/jasonli0226/mlops-template',
    badges: [
      'MLflow',
      'FastAPI',
      'Great Expectations',
      'Prometheus',
      'Grafana',
      'MinIO',
      'PostgreSQL',
      'GitHub Actions',
    ],
    bullets: [
      'Designed a production-ready MLOps reference architecture implementing the full ML lifecycle: experiment tracking, model registry with staging/production promotion, data validation (Great Expectations, 20+ checks), serving, and monitoring.',
      'Integrated MLflow, FastAPI, Prometheus/Grafana, MinIO, and PostgreSQL into a single Docker Compose stack with GitHub Actions CI/CD — demonstrating enterprise-grade MLOps practices for AI/ML teams.',
    ],
  },
  {
    title: 'db-weave: Visual PostgreSQL Schema Designer with AI-Assisted DSL',
    category: 'mlops',
    summary:
      'Visual PostgreSQL schema designer with a custom DSL, interactive ERDs and AI-assisted schema generation.',
    github: 'https://github.com/jasonli0226/db-weave',
    badges: ['React 19', 'NestJS', 'Prisma', 'Peggy Parser', 'ERD', 'OpenAI'],
    bullets: [
      'Designed a visual PostgreSQL schema design tool with a custom DSL (Peggy parser), interactive ERDs via ELK/Dagre auto-layout, and multi-format export (SQL, JSON, PNG, PDF).',
      'Added AI-assisted schema generation via OpenAI for natural-language design and code generation for Prisma, TypeORM, Sequelize, and GraphQL — accelerating data-architecture iteration.',
    ],
  },
  {
    title: 'ml-pipeline: End-to-End ML CI/CD Orchestration CLI',
    category: 'mlops',
    summary:
      'Go CLI for orchestrating end-to-end ML pipelines and deploying models to Docker, Kubernetes and SageMaker.',
    badges: ['Go', 'MLflow', 'Docker', 'Kubernetes', 'AWS SageMaker', 'CI/CD'],
    bullets: [
      'Built a Go CLI for orchestrating end-to-end ML pipelines with sequential, parallel, and dependency-based execution; multi-framework support (TensorFlow, PyTorch, scikit-learn); and semantic model versioning with Git integration.',
      'Implemented automated deployment to Docker, Kubernetes, AWS SageMaker, and Lambda with MLflow model-registry integration, safe rollback, and YAML-configured reproducible workflows.',
    ],
  },
  {
    title: 'pi-slides-skill: Research-Backed, Animated Web Slide Decks',
    category: 'devtools',
    github: 'https://github.com/jasonli0226/pi-slides-skill',
    summary:
      'Coding-agent skill for building research-backed, animated React web slide decks with automated review and PDF export.',
    badges: ['React', 'Vite', 'pi coding agent', 'PDF export'],
    bullets: [
      'pi coding-agent skill: research-backed, animated React web slide decks with automated review and PDF export.',
    ],
  },
  {
    title: 'depscan: Supply-Chain Vulnerability Scanner',
    category: 'devtools',
    summary:
      'Go CLI that scans Go and Node.js dependencies against OSV.dev with risk scoring and CI-ready JSON output.',
    github: 'https://github.com/jasonli0226/depscan',
    badges: ['Go', 'OSV.dev', 'Security', 'Supply Chain'],
    bullets: [
      'Built a Go CLI that scans Go modules (go.mod) and Node.js packages (package-lock.json) against the OSV.dev vulnerability database with 0-100 risk scoring and JSON export for CI integration.',
    ],
  },
  {
    title: 'SecretSieve: Git Secret Detection CLI',
    category: 'devtools',
    summary:
      'CLI that detects exposed secrets in Git repositories, with pre-commit, full-history and commit-range scans.',
    badges: ['Go', 'Security', 'Supply Chain', 'Pre-commit'],
    bullets: [
      'Built a focused CLI that detects exposed secrets (AWS keys, GitHub tokens, database URLs, API keys) in Git repositories — supports pre-commit, full-history, and commit-range scans, scanning 10k files in under 5 seconds.',
      'Designed for CI with JSON output and configurable exit codes, addressing credential leakage as the #1 entry point for modern supply-chain attacks.',
    ],
  },
]
