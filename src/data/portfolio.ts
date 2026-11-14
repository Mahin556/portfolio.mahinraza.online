export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  kind: 'github' | 'blog' | 'email' | 'rss' | 'linkedin' | 'twitter';
}

export interface EngineeringPillar {
  id: string;
  code: string;
  title: string;
  summary: string;
  highlights: string[];
  tools: string[];
}

export interface SkillItem {
  name: string;
  category:
    | 'Cloud & IaC'
    | 'Containers & K8s'
    | 'Observability & SRE'
    | 'CI/CD & GitOps'
    | 'Linux, Networking & Security'
    | 'Languages & Automation';
  focus: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Platform & Automation' | 'Kubernetes & Cloud' | 'Observability & SRE' | 'IaC & Security';
  status: 'Production' | 'Open Source' | 'Blueprint';
  featured: boolean;
  architectureHighlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  articleUrl?: string;
}

export interface PipelineStage {
  step: string;
  stage: string;
  command: string;
  detail: string;
  checks: string[];
}

export interface EngineeringTenet {
  title: string;
  principle: string;
  description: string;
}

export interface ExternalBlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  categorySlug: string;
  tags: string[];
  formattedDate: string;
  readingTimeText: string;
}

export const PORTFOLIO_CONFIG = {
  siteUrl: 'https://portfolio.mahinraza.online',
  blogUrl: 'https://blog.mahinraza.online',
  repoUrl: 'https://github.com/Mahin556/portfolio.mahinraza.online',
  blogRepoUrl: 'https://github.com/Mahin556/blog.mahinraza.online',
  defaultOgImage: '/og-default.png',

  person: {
    name: 'Mahin Raza',
    username: 'Mahin556',
    role: 'DevOps & Cloud Engineer',
    headline: 'Building Resilient Cloud Infrastructure, Automated Delivery & Observable Systems',
    shortBio:
      "I'm a DevOps and Cloud Engineer who enjoys working with Linux, Kubernetes, and cloud technologies. I like building things, automating repetitive tasks, exploring new tools, and solving infrastructure problems.",
    extendedBio:
      'I design, automate, and operate cloud-native infrastructure with a focus on reliability, clean Infrastructure as Code, container orchestration, and high-signal observability. Beyond day-to-day infrastructure work, I document real-world troubleshooting notes, SLO design patterns, and architecture deep dives on my engineering blog.',
    email: 'mahinraza556@gmail.com',
    githubUrl: 'https://github.com/Mahin556',
    avatarUrl: 'https://avatars.githubusercontent.com/Mahin556?s=240',
    availability: 'Open to DevOps, Cloud & Platform Engineering roles',
    location: 'Remote / Worldwide',
  },

  socials: [
    {
      label: 'GitHub',
      handle: '@Mahin556',
      url: 'https://github.com/Mahin556',
      kind: 'github',
    },
    {
      label: 'Engineering Blog',
      handle: 'blog.mahinraza.online',
      url: 'https://blog.mahinraza.online',
      kind: 'blog',
    },
    {
      label: 'Email',
      handle: 'mahinraza556@gmail.com',
      url: 'mailto:mahinraza556@gmail.com',
      kind: 'email',
    },
    {
      label: 'RSS Feed',
      handle: '/rss.xml',
      url: 'https://blog.mahinraza.online/rss.xml',
      kind: 'rss',
    },
  ] as SocialLink[],

  stats: [
    {
      label: 'Core Focus',
      value: 'Cloud, K8s & SRE',
      detail: 'AWS, GCP, Linux & Containers',
    },
    {
      label: 'Provisioning',
      value: '100% Declarative',
      detail: 'Terraform, Helm & GitOps workflows',
    },
    {
      label: 'Observability',
      value: 'SLO-Driven',
      detail: 'Prometheus, OTel & Burn-Rate Alerts',
    },
    {
      label: 'Engineering Notes',
      value: 'Public Runbooks',
      detail: 'Deep dives at blog.mahinraza.online',
    },
  ],

  pillars: [
    {
      id: 'cloud-iac',
      code: '01 // CLOUD & IAC',
      title: 'Cloud Architecture & Infrastructure as Code',
      summary:
        'Provisioning reproducible, version-controlled cloud environments across AWS and GCP with modular Infrastructure as Code, least-privilege IAM, and isolated failure domains.',
      highlights: [
        'Modular Terraform / OpenTofu state management with automated plan validation in pull requests',
        'Multi-AZ VPC networking, private subnets, NAT routing, and security group segmentation',
        'Immutable VM and container base images with Vagrant, Docker, and cloud-init automation',
      ],
      tools: ['AWS', 'Google Cloud', 'Terraform', 'Cloudflare', 'Vagrant', 'IAM'],
    },
    {
      id: 'kubernetes-containers',
      code: '02 // CONTAINERS & K8S',
      title: 'Kubernetes & Container Orchestration',
      summary:
        'Packaging applications into minimal, hardened containers and operating resilient Kubernetes workloads with safe rollouts, resource governance, and autoscaling.',
      highlights: [
        'Multi-stage Docker builds, distroless/non-root runtime images, and vulnerability scanning',
        'Kubernetes deployments with tuned readiness/startup probes, PodDisruptionBudgets, and HPA',
        'Declarative cluster add-ons, ingress routing, TLS lifecycle management, and Helm packaging',
      ],
      tools: ['Kubernetes', 'Docker', 'Helm', 'Argo CD', 'Ingress NGINX', 'Containerd'],
    },
    {
      id: 'observability-sre',
      code: '03 // OBSERVABILITY & SRE',
      title: 'Observability, SLOs & Incident Response',
      summary:
        'Building telemetry pipelines that page on real customer impact and deadline risk rather than noisy host spikes—preserving regional visibility and trace context.',
      highlights: [
        'Multi-window SLO burn-rate alerting and queue-deadline PromQL rules in Prometheus',
        'End-to-end distributed tracing instrumentation and sampling policies with OpenTelemetry',
        'Structured incident command runbooks, regional SLI isolation, and blameless postmortems',
      ],
      tools: ['Prometheus', 'Grafana', 'OpenTelemetry', 'PromQL', 'Alertmanager', 'SLOs'],
    },
    {
      id: 'cicd-linux',
      code: '04 // CI/CD & LINUX',
      title: 'CI/CD Pipelines, Linux & Systems Automation',
      summary:
        'Eliminating repetitive operational toil through automated build/release pipelines, custom CLI scripts, and deep Linux systems & networking troubleshooting.',
      highlights: [
        'GitHub Actions workflows for automated testing, static validation, security checks, and edge deploys',
        'Linux administration, systemd service hardening, process/socket diagnostics, and shell tooling',
        'Custom engineering automation in Python, Bash, Go, and TypeScript',
      ],
      tools: ['Linux', 'GitHub Actions', 'Bash', 'Python', 'Go', 'Networking'],
    },
  ] as EngineeringPillar[],

  skills: [
    // Cloud & IaC
    { name: 'AWS (EC2, VPC, S3, IAM, SQS, EKS)', category: 'Cloud & IaC', focus: 'Cloud Infrastructure' },
    { name: 'Google Cloud (GCP)', category: 'Cloud & IaC', focus: 'Cloud Platform' },
    { name: 'Terraform / OpenTofu', category: 'Cloud & IaC', focus: 'Infrastructure as Code' },
    { name: 'Cloudflare Pages & DNS / Edge', category: 'Cloud & IaC', focus: 'Edge & CDN' },
    { name: 'Vagrant', category: 'Cloud & IaC', focus: 'Reproducible Lab VMs' },
    { name: 'Ansible', category: 'Cloud & IaC', focus: 'Configuration Management' },

    // Containers & K8s
    { name: 'Kubernetes', category: 'Containers & K8s', focus: 'Container Orchestration' },
    { name: 'Docker & Docker Compose', category: 'Containers & K8s', focus: 'Containerization' },
    { name: 'Helm', category: 'Containers & K8s', focus: 'K8s Package Management' },
    { name: 'Argo CD', category: 'Containers & K8s', focus: 'GitOps Continuous Delivery' },
    { name: 'HPA & Workload Autoscaling', category: 'Containers & K8s', focus: 'Elasticity & Scaling' },

    // Observability & SRE
    { name: 'Prometheus & PromQL', category: 'Observability & SRE', focus: 'Metrics & Alerting' },
    { name: 'Grafana', category: 'Observability & SRE', focus: 'Dashboards & Visualization' },
    { name: 'OpenTelemetry (OTel)', category: 'Observability & SRE', focus: 'Distributed Tracing' },
    { name: 'SLIs, SLOs & Error Budgets', category: 'Observability & SRE', focus: 'Reliability Engineering' },
    { name: 'Alertmanager & Incident Command', category: 'Observability & SRE', focus: 'On-Call & Response' },

    // CI/CD & GitOps
    { name: 'GitHub Actions', category: 'CI/CD & GitOps', focus: 'CI/CD Pipelines' },
    { name: 'Git & Trunk / PR Workflows', category: 'CI/CD & GitOps', focus: 'Version Control' },
    { name: 'Container Registry & Signing', category: 'CI/CD & GitOps', focus: 'Artifact Supply Chain' },
    { name: 'Static & Policy Validation', category: 'CI/CD & GitOps', focus: 'Shift-Left Checks' },

    // Linux, Networking & Security
    { name: 'Linux (Ubuntu, Debian, RHEL)', category: 'Linux, Networking & Security', focus: 'OS Internals & Ops' },
    { name: 'TCP/IP, DNS, HTTP/TLS & NGINX', category: 'Linux, Networking & Security', focus: 'Traffic & Reverse Proxy' },
    { name: 'SSH, UFW / iptables & Hardening', category: 'Linux, Networking & Security', focus: 'Host Security' },
    { name: 'IAM Least-Privilege & Secrets', category: 'Linux, Networking & Security', focus: 'Access Control' },

    // Languages & Automation
    { name: 'Bash / POSIX Shell', category: 'Languages & Automation', focus: 'Systems Scripting' },
    { name: 'Python', category: 'Languages & Automation', focus: 'Automation & Tooling' },
    { name: 'Go (Golang)', category: 'Languages & Automation', focus: 'Cloud-Native CLI / Tooling' },
    { name: 'YAML / JSON / HCL', category: 'Languages & Automation', focus: 'Declarative Configs' },
    { name: 'TypeScript', category: 'Languages & Automation', focus: 'Web & Build Automation' },
  ] as SkillItem[],

  projects: [
    {
      slug: 'engineering-blog-syndication-platform',
      title: 'Zero-Database Engineering Blog & GitOps Syndication Pipeline',
      tagline: 'Static Astro platform on Cloudflare Pages with automated validation & multi-platform cross-posting.',
      description:
        'Architected a Git-driven engineering publication platform (blog.mahinraza.online) with zero runtime database dependencies. Markdown commits trigger CI validation, automated OpenGraph social card generation, client-side search indexing, and opt-in cross-posting to DEV and Hashnode with canonical SEO protection.',
      category: 'Platform & Automation',
      status: 'Production',
      featured: true,
      architectureHighlights: [
        'Automated Markdown & frontmatter linter (validate-blogs.ts) enforcing metadata, code fence languages, and asset integrity in GitHub Actions',
        'Idempotent DEV.to and Hashnode API publishers that rewrite relative asset paths to canonical edge URLs',
        'Sub-50ms edge delivery on Cloudflare Pages with immutable asset caching and strict security headers',
      ],
      stack: ['Astro', 'TypeScript', 'GitHub Actions', 'Cloudflare Pages', 'Tailwind CSS', 'REST / GraphQL APIs'],
      liveUrl: 'https://blog.mahinraza.online',
      repoUrl: 'https://github.com/Mahin556/blog.mahinraza.online',
    },
    {
      slug: 'slo-regional-observability-alerting',
      title: 'Multi-Region SLO, Seasonal Baseline & Queue-Age Alerting Suite',
      tagline: 'High-signal PromQL recording and alerting patterns that eliminate false-positive paging.',
      description:
        'Designed practical Prometheus recording rules and alerting contracts for distributed queues and multi-region services—replacing naive depth or global-average thresholds with deadline-age budgets, regional failure-domain SLIs, and explicit missing-telemetry detection.',
      category: 'Observability & SRE',
      status: 'Blueprint',
      featured: true,
      architectureHighlights: [
        'Queue backlog alerting tied to oldest-eligible message age, consumer readiness, and stalled-progress detection',
        'Per-region SLI ratios with absent-metric heartbeats so regional blackholes never hide behind healthy global traffic',
        'Seasonal traffic anomaly diagnostics decoupled from customer-facing SLO burn-rate pages',
      ],
      stack: ['Prometheus', 'PromQL', 'Alertmanager', 'Grafana', 'Amazon SQS', 'SRE'],
      articleUrl: 'https://blog.mahinraza.online/posts/2026-09-29-queue-backlog-batch-spikes-idle-consumers-alerting/',
    },
    {
      slug: 'opentelemetry-context-sampling-lab',
      title: 'OpenTelemetry Distributed Tracing & Context Propagation Lab',
      tagline: 'Verifying W3C TraceContext propagation, parent-based sampling, and non-recording remote spans.',
      description:
        'Built hands-on Python and microservice tracing experiments demonstrating how W3C traceparent headers propagate across service boundaries, why extracted remote contexts report isRecording=false, and how ParentBased samplers govern downstream span recording.',
      category: 'Observability & SRE',
      status: 'Blueprint',
      featured: true,
      architectureHighlights: [
        'End-to-end W3C TraceContext extraction and injection across HTTP service boundaries',
        'Deterministic verification of ParentBased(root=TraceIdRatioBased) sampling behavior',
        'Clear separation of context propagation diagnostics from local span recording overhead',
      ],
      stack: ['OpenTelemetry', 'Python', 'Distributed Tracing', 'W3C TraceContext', 'Docker'],
      articleUrl: 'https://blog.mahinraza.online/posts/2026-09-29-remote-parent-isrecording-false-sampling/',
    },
    {
      slug: 'kubernetes-gitops-cluster-blueprint',
      title: 'Cloud-Native Kubernetes & GitOps Delivery Environment',
      tagline: 'Declarative container platform workflow from multi-stage Docker builds to automated K8s rollouts.',
      description:
        'Reference Kubernetes deployment workflow combining hardened multi-stage container builds, GitHub Actions CI verification, Helm chart templating, health probes, and declarative rollouts with resource requests/limits and horizontal pod autoscaling.',
      category: 'Kubernetes & Cloud',
      status: 'Blueprint',
      featured: true,
      architectureHighlights: [
        'Non-root multi-stage Dockerfiles with minimal attack surface and deterministic layer caching',
        'Startup, readiness, and liveness probe separation to prevent premature pod restarts under cold start',
        'Declarative namespaces, network policies, and HPA scaling policies managed entirely through Git',
      ],
      stack: ['Kubernetes', 'Docker', 'Helm', 'GitHub Actions', 'Linux', 'YAML'],
      repoUrl: 'https://github.com/Mahin556',
    },
    {
      slug: 'terraform-cloud-network-foundation',
      title: 'Modular Cloud VPC & Linux Bastion Infrastructure Stack',
      tagline: 'Reusable Infrastructure as Code templates for segmented cloud networking and hardened compute.',
      description:
        'Modular cloud infrastructure setup provisioning segmented public/private subnets, routing tables, least-privilege IAM roles, and cloud-init bootstrapped Linux instances with automated Vagrant local parity for rapid testing.',
      category: 'IaC & Security',
      status: 'Blueprint',
      featured: false,
      architectureHighlights: [
        'Reusable Terraform modules separating network topology, IAM policies, and compute lifecycles',
        'Automated Linux host bootstrapping with SSH key-only auth, firewall rules, and systemd unit templates',
        'Local multi-VM testing parity using Vagrant before applying changes to cloud environments',
      ],
      stack: ['Terraform', 'AWS', 'Linux', 'Vagrant', 'Bash', 'Networking'],
      repoUrl: 'https://github.com/Mahin556',
    },
    {
      slug: 'small-team-incident-command-framework',
      title: 'Small-Team Incident Command & On-Call Escalation Playbook',
      tagline: 'Lightweight operational playbook for 1–4 responder teams to coordinate outages safely.',
      description:
        'Codified an actionable incident command protocol tailored for lean engineering teams—making Incident Command, Operations, Communications, and Scribe responsibilities explicit even when combined on a two-person rotation, with clear triggers to split roles as severity grows.',
      category: 'Observability & SRE',
      status: 'Blueprint',
      featured: false,
      architectureHighlights: [
        'Explicit role-handoff protocol preventing unnamed coordination gaps during high-stress incidents',
        'Dedicated operational attention guardrails separating live production changes from stakeholder updates',
        'Structured timeline capture for blameless post-incident reviews and action-item tracking',
      ],
      stack: ['Incident Response', 'SRE', 'On-Call', 'Runbooks', 'Operations'],
      articleUrl: 'https://blog.mahinraza.online/posts/2026-09-29-small-team-incident-command-roles/',
    },
  ] as PortfolioProject[],

  pipelineStages: [
    {
      step: '01',
      stage: 'Plan & IaC Review',
      command: 'terraform plan -out=tfplan && tflint',
      detail: 'Declarative network, IAM, and cluster changes peer-reviewed in Git before touching cloud APIs.',
      checks: ['State drift detection', 'Least-privilege IAM diff', 'Module version pinning'],
    },
    {
      step: '02',
      stage: 'CI Build & Policy Gate',
      command: 'docker buildx build --target=runtime .',
      detail: 'Automated GitHub Actions pipelines run tests, linters, and build minimal non-root container artifacts.',
      checks: ['Multi-stage distroless build', 'Config & schema validation', 'Immutable SHA tagging'],
    },
    {
      step: '03',
      stage: 'Progressive K8s Rollout',
      command: 'kubectl rollout status deploy/api -n prod',
      detail: 'Zero-downtime deployments guarded by startup/readiness probes, resource quotas, and disruption budgets.',
      checks: ['Startup & readiness gates', 'Pod anti-affinity across AZs', 'Automated rollback on failure'],
    },
    {
      step: '04',
      stage: 'SLOs & Telemetry Loop',
      command: 'promtool check rules alerts/slo_burn.yml',
      detail: 'OpenTelemetry traces and Prometheus regional SLIs continuously verify user experience after release.',
      checks: ['Per-region SLI boundaries', 'Burn-rate & deadline alerts', 'Actionable incident runbooks'],
    },
  ] as PipelineStage[],

  tenets: [
    {
      title: 'Alert on Customer Impact, Not Raw Noise',
      principle: 'observability.symptom_based = true',
      description:
        'CPU spikes and batch queue bursts are context, not automatically incidents. Page on SLO burn rates, deadline risk, and stalled progress.',
    },
    {
      title: 'Preserve Failure-Domain Boundaries',
      principle: 'sli.aggregation != "global_only"',
      description:
        'Global averages conceal single-AZ or low-volume regional blackholes. Track health per independent failure domain with missing-series guards.',
    },
    {
      title: 'Everything Reproducible from Git',
      principle: 'infra.source_of_truth = "git"',
      description:
        'Servers, cluster manifests, alert rules, and documentation belong in version control so environments can be rebuilt deterministically.',
    },
    {
      title: 'Automate Repetitive Operational Toil',
      principle: 'ops.manual_steps -> 0',
      description:
        'If a task has to be executed manually more than twice, turn it into an idempotent script, CI workflow, or self-validating tool.',
    },
  ] as EngineeringTenet[],
};

export const FALLBACK_BLOG_POSTS: ExternalBlogPost[] = [
  {
    slug: '2026-09-29-queue-backlog-batch-spikes-idle-consumers-alerting',
    title: 'How to Alert on Queue Backlog Without Paging on Batch Spikes or Idle Consumers',
    description:
      'Alert on queue age, deadlines and stalled progress while distinguishing normal batch accumulation from idle or failed consumers.',
    category: 'Observability & Monitoring',
    categorySlug: 'observability-monitoring',
    tags: ['Monitoring', 'Queue', 'Prometheus', 'SQS'],
    formattedDate: 'Sep 29, 2026',
    readingTimeText: '6 min read',
  },
  {
    slug: '2026-09-29-regional-outages-hidden-by-dashboard-aggregation',
    title: 'Why Dashboard Aggregation Hides Regional Outages and How to Detect Them',
    description:
      'Preserve regional failure boundaries in SLIs and dashboards, detect missing regions explicitly, and avoid global aggregates that conceal outages.',
    category: 'Observability & Monitoring',
    categorySlug: 'observability-monitoring',
    tags: ['Monitoring', 'Prometheus', 'Dashboard', 'SLO'],
    formattedDate: 'Sep 29, 2026',
    readingTimeText: '6 min read',
  },
  {
    slug: '2026-09-29-remote-parent-isrecording-false-sampling',
    title: 'Why Remote Parents Have isRecording=false: Sampling and Child Spans',
    description:
      'Distinguish a non-recording remote context from the recording and sampling decisions of the local child span.',
    category: 'Observability & Monitoring',
    categorySlug: 'observability-monitoring',
    tags: ['OpenTelemetry', 'Sampling', 'Distributed Tracing', 'Python'],
    formattedDate: 'Sep 29, 2026',
    readingTimeText: '6 min read',
  },
  {
    slug: '2026-09-29-seasonal-traffic-baselines-slo-volume-alerting',
    title: 'How to Alert on Seasonal Traffic with Baselines, SLOs, and Volume Guards',
    description:
      'Combine seasonal traffic diagnostics with SLO burn alerts and explicit low-volume policies without allowing baselines to learn an outage.',
    category: 'Observability & Monitoring',
    categorySlug: 'observability-monitoring',
    tags: ['Monitoring', 'Prometheus', 'SLO', 'Alerting'],
    formattedDate: 'Sep 29, 2026',
    readingTimeText: '7 min read',
  },
  {
    slug: '2026-09-29-small-team-incident-command-roles',
    title: 'How to Run Incident Command Safely with Combined Roles on a Small Team',
    description:
      'Run incident command with one to four responders by making combined roles explicit, protecting operational attention, and splitting responsibilities before coordination fails.',
    category: 'Reliability & Incident Management',
    categorySlug: 'reliability-incident-management',
    tags: ['Incident Response', 'Incident Management', 'SRE', 'On-Call'],
    formattedDate: 'Sep 29, 2026',
    readingTimeText: '8 min read',
  },
];
