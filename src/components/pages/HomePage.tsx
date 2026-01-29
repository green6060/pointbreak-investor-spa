import {
  MessageSquare,
  Users,
  Video,
  Sparkles,
  TrendingUp,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/Section";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface HomePageProps {
  onPageChange?: (page: string) => void;
}

const features = [
  {
    icon: MessageSquare,
    title: "Structured, Not Chaotic",
    description:
      "Live discussions are guided by clear formats and timing, keeping conversations focused and easy to follow.",
  },
  {
    icon: Users,
    title: "Participation That Matters",
    description:
      "Audience engagement is designed to shape the discussion—not disappear into comment feeds.",
  },
  {
    icon: Video,
    title: "Moments That Live On",
    description:
      "AI captures the most impactful parts of a discussion, extending the conversation beyond the live moment.",
  },
  {
    icon: Sparkles,
    title: "AI That Adds Clarity",
    description:
      "AI adds factual context to debates, helping viewers better understand what's being discussed.",
  },
  {
    icon: TrendingUp,
    title: "Creator Dashboard",
    description:
      "A built-in dashboard shows earnings, engagement, and performance metrics that matter to creators.",
  },
  {
    icon: Lightbulb,
    title: "Discussion, Evolved",
    description:
      "A modern platform designed for how people actually want to engage with ideas today.",
  },
];

export function HomePage({ onPageChange }: HomePageProps) {
  const heroSection = useScrollAnimation();
  const investorSection = useScrollAnimation();

  const handleCreatorContact = () => {
    window.location.href =
      "mailto:creators@pointbreak.com?subject=I%20want%20to%20host%20debates%20on%20PointBreak";
  };

  const handleInvestorContact = () => {
    window.location.href =
      "mailto:investors@pointbreak.com?subject=Investor%20interest%20in%20PointBreak";
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background pt-20 lg:pt-32 pb-12 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="mb-6">The next evolution of live discussion.</h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8">
              PointBreak is a live debate and discussion platform designed for
              clear, engaging conversations. Structured formats and gamified
              participation keep debates focused and energetic.{" "}
              <span className="text-foreground font-bold">
                AI-powered fact-checking and automated highlight creation
              </span>{" "}
              turn live debates into short, shareable clips built for viral
              distribution.
            </p>
          </div>
        </div>
      </section>

      {/* The Reality of Online Debate */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-6">The Reality of Online Debate</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Live debates online are hard to follow. Conversations get spread
                across long streams, comment sections, and reaction videos. When
                people want to join in, their only option is usually to drop
                comments that get buried—or create separate content that pulls
                the discussion in a new direction.
              </p>
              <p>
                As a result, good points are missed, conversations lose
                momentum, and debates rarely move forward in a meaningful way.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/Y97i-w5PbMg"
                title="The Reality of Online Debate"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </Section>

      {/* How We're Solving It */}
      <Section className="bg-card/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
                alt="AI-powered solutions"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="mb-6">How We're Solving It</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                PointBreak is built to keep live debates focused,
                understandable, and worth participating in. Discussions follow a
                clear flow, with defined turns and audience participation that
                adds to the conversation.
              </p>
              <p>
                <span className="text-primary font-semibold">
                  Sebastian — PointBreak's AI engine —
                </span>{" "}
                captures key moments as debates unfold, turning strong arguments
                and important exchanges into short, shareable clips. Sebastian
                also adds fact context to debates, helping viewers stay
                informed.
              </p>
              <p>
                The result is a more engaging debate experience, built for
                participation.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* How PointBreak Works */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-6">How PointBreak Works</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                PointBreak brings live debates into one place, making
                conversations easier to follow and helping them move forward.
                Instead of jumping between long streams, comment feeds, and
                reaction videos, discussions stay focused within a single,
                shared experience.
              </p>
              <p>
                Audiences don't just watch — they take part in real time.
                Viewers participate through a structured and{" "}
                <span className="text-primary font-semibold">
                  gamified experience
                </span>{" "}
                that gives them clear ways to contribute, react, and influence
                the discussion without overwhelming it.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800"
                alt="Structured discussion format"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Built for Creators */}
      <Section className="bg-card/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-1 lg:order-2">
            <h2 className="mb-6">Built for Creators Who Lead Conversations</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                PointBreak is designed for creators who want to host thoughtful,
                engaging debates. Each discussion follows a clear flow that
                encourages fairness, focus, and respectful exchange.
              </p>
              <p>
                <span className="text-primary font-semibold">
                  AI-generated highlights viralize debates across platforms
                </span>
                , extending the impact of each conversation beyond the live
                session. PointBreak gives creators new ways to earn through
                participation and audience engagement.
              </p>
            </div>
          </div>
          <div className="relative order-2 lg:order-1">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1664277497084-92c27082bc08?w=800"
                alt="Creator content streaming"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Lead the Debate CTA */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-4">Lead the Debate</h2>
          <p className="text-lg text-muted-foreground mb-8">
            We're onboarding a select group of political content creators to
            help shape the next generation of live debate on PointBreak.
          </p>
          <Button
            size="lg"
            className="text-base"
            onClick={handleCreatorContact}
          >
            Host on PointBreak
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Or email us at creators@pointbreak.com
          </p>
        </div>
      </Section>

      {/* More Than Just Watching */}
      <Section className="bg-card/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-6">More Than Just Watching</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <span className="text-primary font-semibold">
                  PointBreak is designed for audiences who want to participate,
                  not just watch.
                </span>{" "}
                Anyone can contribute to live discussions in meaningful
                ways—making it possible to be heard and grow influence through
                thoughtful ideas and participation.
              </p>
              <p>
                Viewers can engage during debates, express their perspective,
                and gain clarity through added context. The result is an
                experience that feels active, informed, and rewarding.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
                alt="Active audience engagement"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Features Grid */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-background border border-border rounded-lg p-6 hover:border-primary/50 transition-all"
            >
              <div className="w-10 h-10 bg-foreground rounded flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-background" />
              </div>
              <h3 className="mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* For Investors Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-card/50">
        <div
          ref={investorSection.ref}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 relative z-10 ${
            investorSection.isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="mb-4">For Investors</h2>
          <p className="text-lg text-muted-foreground mb-8">
            PointBreak is led by an ex–Goldman Sachs founder with a background
            in finance and operations, focused on capital discipline and
            measured execution.{" "}
            <button
              onClick={() => onPageChange?.("about")}
              className="text-lg text-primary hover:underline cursor-pointer font-semibold"
            >
              The team
            </button>{" "}
            brings together political creator insight, influencer marketing
            experience, and applied AI to validate engagement and monetization
            while keeping risk and costs under control.
          </p>
          <Button
            size="lg"
            className="text-base"
            onClick={handleInvestorContact}
          >
            Contact the Founders
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Or email us directly at investors@pointbreak.com
          </p>
        </div>
      </section>
    </div>
  );
}
