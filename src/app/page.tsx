import { ChatTwin } from "./components/chat-twin";

export default function Home() {
  const stats = [
    { label: "System uptime lift", value: "30%+", detail: "HA AWS architectures" },
    { label: "Deployment speed", value: "50% faster", detail: "Infra-as-code & CI/CD" },
    { label: "Downtime reduced", value: "25%", detail: "Observability & alerting" },
  ];

  const experience = [
    {
      company: "Accenture Federal Services",
      role: "AWS Cloud Engineer",
      period: "Oct 2024 — Present",
      bullets: [
        "Architected highly available stacks with EC2, VPC, RDS, and S3 for federal workloads.",
        "Hardened cloud security with IAM roles, KMS encryption, and segmented Security Groups.",
        "Automated infra provisioning via Terraform & CloudFormation, cutting deploy time by half.",
        "Closed IAM/VPC/DNS incidents and tuned monitoring with CloudWatch, CloudTrail, and Datadog.",
      ],
    },
    {
      company: "Freelance (AWS IQ)",
      role: "AWS Solutions Architect",
      period: "Jun 2022 — Jul 2024",
      bullets: [
        "Delivered secure, cost-efficient environments guided by the AWS Well-Architected Framework.",
        "Built repeatable templates with CloudFormation and Terraform for small-to-mid clients.",
        "Advised on embedding GenAI (ChatGPT, Claude) into automation and internal workflows.",
      ],
    },
  ];

  const skillSets = [
    {
      title: "Cloud & Platform",
      items: ["AWS (EC2, S3, RDS, IAM, VPC, CloudFormation, CloudWatch)", "Linux, Windows Server, Agile/Scrum"],
    },
    {
      title: "DevOps & IaC",
      items: ["Terraform, Ansible, CloudFormation", "Git, Jenkins, Docker, CI/CD pipelines"],
    },
    {
      title: "Automation & Observability",
      items: ["Python, Bash, Generative AI tooling", "CloudWatch, CloudTrail, Datadog monitoring"],
    },
  ];

  const certifications = [
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Cloud Practitioner",
    "AWS Certified AI Practitioner",
  ];

  return (
    <div className="relative isolate overflow-hidden px-6 pb-16 pt-10 sm:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.14),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(34,211,238,0.12),transparent_30%),radial-gradient(circle_at_30%_70%,rgba(34,197,94,0.12),transparent_40%)]" />
        <div className="absolute inset-20 rounded-[32px] border border-white/5 bg-white/5 blur-3xl" />
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 text-white">
        <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-purple-500/10 backdrop-blur-2xl sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
            <span className="rounded-full bg-white/10 px-3 py-1">Enterprise-ready</span>
            <span className="rounded-full bg-gradient-to-r from-purple-500/40 to-cyan-400/40 px-3 py-1">
              AWS Cloud & DevOps
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">Available for cloud/DevOps roles</span>
          </div>

          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm uppercase tracking-[0.3rem] text-white/60">Mohammed Ahmed</p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                AWS Cloud Engineer crafting resilient, cost-optimized platforms.
              </h1>
              <p className="text-lg text-white/70">
                AWS-certified engineer with 3+ years delivering secure, automated infrastructures for federal and private
                sector teams. Builds scalable architectures, hardens security, and accelerates delivery with
                infrastructure-as-code and CI/CD.
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-white/70">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Open to cloud & DevOps roles</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">AWS GovCloud & Commercial</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Security-first & compliant</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:Moaminahmed08@gmail.com"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-purple-500/30 transition hover:-translate-y-0.5 hover:shadow-purple-500/40"
                >
                  Email Mohammed
                  <span className="transition group-hover:translate-x-0.5">↗</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/mohammed-a-792b9a286/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-cyan-300/60"
                >
                  LinkedIn
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href="tel:+12027069194"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-emerald-300/60"
                >
                  Call
                  <span aria-hidden>•</span>
                  (202) 706-9194
                </a>
                <a
                  href="/Mohammed_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-purple-300/60"
                >
                  Download Résumé
                </a>
              </div>
            </div>

            <div className="grid w-full max-w-sm grid-cols-1 gap-4 sm:grid-cols-3 sm:max-w-full">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-lg shadow-purple-500/10"
                >
                  <p className="text-sm uppercase tracking-wide text-white/60">{stat.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="text-sm text-white/60">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-indigo-500/10 backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">Career Journey</h2>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                Delivery. Security. Scale.
              </span>
            </div>
            <div className="mt-6 space-y-6">
              {experience.map((role) => (
                <div key={role.company} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm uppercase tracking-wide text-white/60">{role.company}</p>
                      <h3 className="text-lg font-semibold">{role.role}</h3>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                      {role.period}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/70">
                    {role.bullets.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1 text-cyan-300">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur">
              <h2 className="text-xl font-semibold">Capability Stack</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {skillSets.map((set) => (
                  <div
                    key={set.title}
                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-4"
                  >
                    <p className="text-sm uppercase tracking-wide text-white/60">{set.title}</p>
                    <ul className="mt-3 space-y-2 text-sm text-white/70">
                      {set.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-purple-400 to-cyan-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-emerald-500/10 backdrop-blur">
              <h2 className="text-xl font-semibold">Education & Certifications</h2>
              <div className="mt-4 space-y-3 text-sm text-white/70">
                <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-emerald-300 to-cyan-300" />
                  <div>
                    <p className="font-medium text-white">AWS Cloud Application Developer Program</p>
                    <p className="text-white/60">AWS Cloud Institute — In Progress</p>
                    <p className="text-white/60">
                      Built scalable stacks with EC2, RDS, S3, CloudFront, and CodePipeline/Build/Deploy; created
                      serverless apps with Lambda, API Gateway, DynamoDB, and AI/ML integrations.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-emerald-300 to-cyan-300" />
                  <div>
                    <p className="font-medium text-white">B.A. in English</p>
                    <p className="text-white/60">Addis Ababa University, Ethiopia</p>
                  </div>
                </div>
                <div className="grid gap-2 rounded-2xl border border-white/5 bg-white/[0.02] p-3">
                  <p className="text-sm font-semibold text-white">Certifications</p>
                  <div className="flex flex-wrap gap-2">
                    {certifications.map((cert) => (
                      <span
                        key={cert}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-purple-500/10 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Portfolio & Case Studies</h2>
            <span className="text-sm text-white/60">Launch-ready — links can be added as work ships.</span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {["Migration to AWS Commercial", "GenAI Automation Packs", "Observability Modernization"].map((title) => (
              <div
                key={title}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-white/5 p-5"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.15),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(34,211,238,0.12),transparent_40%)]" />
                <div className="relative space-y-3">
                  <p className="text-sm uppercase tracking-wide text-white/60">Coming soon</p>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-sm text-white/70">
                    Placeholder for deep-dives on architectures, IaC patterns, runbooks, and outcomes. Add repo links or
                    demo videos when ready.
                  </p>
                  <button className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 transition hover:-translate-y-0.5 hover:border-cyan-200/50">
                    Add link later
                    <span aria-hidden>↗</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <ChatTwin />

        <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-purple-600/60 via-indigo-600/60 to-cyan-500/60 p-[1px] shadow-2xl shadow-purple-500/20 backdrop-blur">
          <div className="h-full rounded-[22px] bg-slate-950/90 p-8 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.25rem] text-white/70">Let&apos;s build</p>
                <h2 className="text-2xl font-semibold sm:text-3xl">
                  Need resilient, secure, and observable cloud platforms?
                </h2>
                <p className="text-white/70">
                  I design and automate AWS environments that stay compliant, scale under load, and keep teams shipping
                  faster. Open to cloud engineering and DevOps roles.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:Moaminahmed08@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-white/30 transition hover:-translate-y-0.5"
                >
                  Book a call
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href="/Mohammed_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5"
                >
                  Download résumé
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
