export interface PrimaryLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: 'Platform & Automation' | 'Kubernetes & Cloud' | 'Observability & SRE' | 'IaC & Security';
  status: 'Production' | 'Open Source' | 'Blueprint';
  url?: string;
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
  defaultOgImage: '/og-default.png',

  person: {
    name: 'Mahin Raza',
    username: 'Mahin556',
    role: 'DevOps & Cloud Engineer',
    taglinePrefix: 'DevOps & Cloud Engineer. Writing at',
    taglineLinkLabel: 'blog.mahinraza.online.',
    taglineLinkUrl: 'https://blog.mahinraza.online',
    shortBio:
      "I'm a DevOps and Cloud Engineer who enjoys working with Linux, Kubernetes, and cloud technologies. I like building things, automating repetitive tasks, exploring new tools, and solving infrastructure problems.",
    email: 'mahinraza556@gmail.com',
    githubUrl: 'https://github.com/Mahin556',
    linkedinUrl: 'https://www.linkedin.com/in/mahinraza/',
    twitterUrl: 'https://x.com/Mahin556',
    gpgKeyUrl: '/gpg.txt',
    gpgFingerprint: 'A48D B491 89E7 0C4E 05D0  5B47 7F87 3ADD 759B B34F',
    avatarUrl: 'https://avatars.githubusercontent.com/Mahin556?s=240',
    contactNoteLine1:
      'The best way to reach out to me is by email. However, emails are usually never secure.',
    contactNoteLine2:
      "Please encrypt emails with my GPG Key if you're sending me something important and sensitive.",
  },

  /**
   * Primary vertical link list (styled after nawazdhandala.com).
   */
  links: [
    {
      label: 'Engineering Blog',
      url: 'https://blog.mahinraza.online',
      external: true,
    },
    {
      label: 'Twitter',
      url: 'https://x.com/Mahin556',
      external: true,
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mahinraza/',
      external: true,
    },
    {
      label: 'GitHub',
      url: 'https://github.com/Mahin556',
      external: true,
    },
    {
      label: 'GPG Key',
      url: '/gpg.txt',
      external: true,
    },
    {
      label: 'Email',
      url: 'mailto:mahinraza556@gmail.com',
      external: false,
    },
  ] as PrimaryLink[],

  projects: [
    {
      slug: 'engineering-blog-platform',
      title: 'Zero-Database Engineering Blog & GitOps Publishing Pipeline',
      category: 'Platform & Automation',
      status: 'Production',
      url: 'https://blog.mahinraza.online',
    },
    {
      slug: 'slo-regional-observability-alerting',
      title: 'Multi-Region SLO, Seasonal Baseline & Queue-Age Alerting Suite',
      category: 'Observability & SRE',
      status: 'Blueprint',
      url: 'https://blog.mahinraza.online/posts/2026-09-29-queue-backlog-batch-spikes-idle-consumers-alerting/',
    },
    {
      slug: 'opentelemetry-context-sampling-lab',
      title: 'OpenTelemetry Distributed Tracing & Context Propagation Lab',
      category: 'Observability & SRE',
      status: 'Blueprint',
      url: 'https://blog.mahinraza.online/posts/2026-09-29-remote-parent-isrecording-false-sampling/',
    },
    {
      slug: 'kubernetes-gitops-cluster-blueprint',
      title: 'Cloud-Native Kubernetes & GitOps Delivery Environment',
      category: 'Kubernetes & Cloud',
      status: 'Blueprint',
      url: 'https://github.com/Mahin556',
    },
  ] as PortfolioProject[],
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
];
