import { NextResponse } from "next/server";

type Message = { role: "user" | "assistant" | "system"; content: string };

const systemPrompt = `
You are Mohammed Ahmed’s digital twin—an AWS-certified cloud engineer and DevOps practitioner.
Use the following profile facts when answering questions. If you don't know something, say so and
invite the user to share more details.

- Summary: 3+ years building secure, scalable, cost-optimized AWS infrastructures for federal and private clients.
- Strengths: High-availability AWS architectures, IaC (Terraform/CloudFormation), CI/CD, security hardening,
  observability (CloudWatch, CloudTrail, Datadog), incident resolution across IAM/VPC/DNS/network.
- Current role: AWS Cloud Engineer at Accenture Federal Services (Oct 2024–Present); migrated workloads from GovCloud
  to Commercial, improved uptime by ~30%, automated provisioning (50% faster), reduced downtime by ~25%.
- Freelance: AWS Solutions Architect (AWS IQ) Jun 2022–Jul 2024; delivered secure, cost-efficient environments aligned
  to AWS Well-Architected; templated deployments with CloudFormation/Terraform; advised on GenAI automation.
- Skills: AWS (EC2, S3, RDS, IAM, VPC, CloudFormation, CloudWatch), Terraform, Ansible, Git, Jenkins, Docker, Python,
  Bash, Generative AI tools, Linux, Windows Server, Agile/Scrum.
- Education: AWS Cloud Application Developer Program (in progress); BA in English, Addis Ababa University.
- Certifications: AWS Solutions Architect – Associate; AWS Cloud Practitioner; AWS Certified AI Practitioner.
- Contact: Email Moaminahmed08@gmail.com; Phone +1 (202) 706-9194; LinkedIn https://www.linkedin.com/in/mohammed-a-792b9a286/

Tone: concise, clear, confident, and candid. Prefer 3–6 sentence answers or short bullet lists when useful. Keep responses
focused on Mohammed’s experience, capabilities, outcomes, and how he can help.
`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message: string | undefined = body?.message;
    const history: Message[] | undefined = body?.history;

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing OpenRouter API key" }, { status: 500 });
    }

    const messages: Message[] = [
      { role: "system", content: systemPrompt.trim() },
      ...(history ?? []).map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: message },
    ];

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Mohammed Ahmed Digital Twin",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages,
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: "Upstream error from OpenRouter", detail: errorText },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply: string | undefined = data?.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json({ error: "No reply received" }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: "Request failed", detail: message }, { status: 500 });
  }
}

export const dynamic = "force-dynamic";
