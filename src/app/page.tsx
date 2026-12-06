import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Code2,
  FlaskConical,
  GitPullRequest,
  Lock,
  Network,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ThemeToggle } from '@/components/ThemeToggle';

const CAPABILITIES = [
  {
    icon: ShieldCheck,
    title: 'Team Workspaces & Access Control',
    badge: 'Workspaces',
    badgeVariant: 'success' as const,
    description:
      'Organize repositories, members, audit trails, and usage quotas inside isolated team workspaces with granular role permissions.',
  },
  {
    icon: GitPullRequest,
    title: 'Automated Pull Request Reviews',
    badge: 'Code Review',
    badgeVariant: 'success' as const,
    description:
      'Analyze pull request diffs automatically, highlight code quality and logic issues inline, and require engineer approval before publishing to GitHub.',
  },
  {
    icon: Lock,
    title: 'Security & Dependency Intelligence',
    badge: 'Security',
    badgeVariant: 'success' as const,
    description:
      'Detect static code vulnerabilities, exposed secrets, vulnerable dependencies, and container misconfigurations with structured triage workflows.',
  },
  {
    icon: Network,
    title: 'Software Architecture Explorer',
    badge: 'Architecture',
    badgeVariant: 'success' as const,
    description:
      'Visualize module dependency graphs, identify circular dependencies, and monitor layer boundaries and coupling hotspots.',
  },
  {
    icon: Bot,
    title: 'Repository-Aware AI Assistant',
    badge: 'AI Assistant',
    badgeVariant: 'success' as const,
    description:
      'Ask questions about your codebase with grounded file and line citations, code explanations, and safe refactoring guidance.',
  },
  {
    icon: FlaskConical,
    title: 'AI Test Studio',
    badge: 'Testing',
    badgeVariant: 'success' as const,
    description:
      'Generate syntax-checked unit, integration, and regression tests for changed modules with review and export controls.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--card)]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>CodePilot AI</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border)]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
            <div className="max-w-3xl">
              <Badge variant="default" className="mb-4">
                Intelligent Code Review Platform
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Production-grade AI code intelligence with{' '}
                <span className="text-[var(--primary)]">security-first isolation</span>.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-[var(--muted-foreground)]">
                CodePilot AI unifies GitHub repository management, automated pull request reviews,
                vulnerability scanning, architecture analysis, and AI-assisted testing inside one
                collaborative engineering workspace.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" asChild>
                  <Link href="/register">
                    Create engineering workspace
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/login">Sign in to dashboard</Link>
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-[var(--muted-foreground)]">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  GitHub App Integration
                </span>
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Role-Based Team Access
                </span>
                <span className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  Isolated Team Workspaces
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Everything your engineering team needs in one platform
            </h2>
            <p className="mt-2 text-[var(--muted-foreground)]">
              Connect your repositories to automate pull request reviews, surface security
              vulnerabilities early, inspect dependency graphs, and accelerate test coverage with
              full human oversight.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <Card key={cap.title} className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant={cap.badgeVariant}>{cap.badge}</Badge>
                    </div>
                    <CardTitle>{cap.title}</CardTitle>
                    <CardDescription className="leading-relaxed">{cap.description}</CardDescription>
                  </CardHeader>
                  <CardContent />
                </Card>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--card)] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-[var(--muted-foreground)] sm:flex-row sm:px-6">
          <p>CodePilot AI — Intelligent Code Review Platform</p>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-[var(--foreground)]">
              Sign in
            </Link>
            <Link href="/register" className="hover:text-[var(--foreground)]">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
