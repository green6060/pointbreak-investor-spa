import { useState } from "react";
import { Video, ChevronDown, Handshake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What is PointBreak?",
    answer:
      "PointBreak is a live debate and discussion platform designed to bring structure, participation, and continuity to online conversations. It combines structured formats with AI-powered highlights and insights to turn live discussion into lasting content.",
  },
  {
    question: "How is PointBreak different from YouTube, TikTok, or Twitch?",
    answer:
      "Traditional platforms center on long-form video and comment sections. PointBreak is built specifically for live debate—using time-bound exchanges, real-time audience interaction, and AI-generated highlights to keep discussions focused and engaging.",
  },
  {
    question: "What is SEBASTIAN™?",
    answer:
      "SEBASTIAN™ is PointBreak's AI engine that automatically captures the most impactful moments from live discussions and turns them into short, shareable video highlights. It helps extend the life and reach of every debate beyond the live stream.",
  },
  {
    question: "Who is PointBreak for?",
    answer:
      "PointBreak is built for creators, influencers, and communities that want structured, interactive discussions. It's also for people who care about ideas—giving anyone the opportunity to participate, be heard, and grow influence through thoughtful contributions.",
  },
  {
    question: "How do creators monetize on PointBreak?",
    answer:
      "Creators can monetize through audience interaction, platform-native support tools, and AI-generated content that is optimized for distribution. PointBreak unlocks additional monetization opportunities beyond traditional ads.",
  },
  {
    question: "Can viewers participate, or is it just for watching?",
    answer:
      "Viewers actively participate. They can react, voice opinions, and engage in structured ways during live discussions—making the experience interactive and dynamic.",
  },
  {
    question: "When will PointBreak be available?",
    answer:
      "PointBreak is currently in active development, with creators and influencers already onboarding. We're expanding the team and working hard behind the scenes to bring PointBreak to a broader audience as the platform continues to take shape.",
  },
];

export function ContactPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="mb-6">Contact</h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Whether you're a creator interested in hosting debates, an
              investor exploring PointBreak, or a partner with questions—we'd
              love to connect.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Creators & Influencers */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Creators & Influencers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Interested in hosting debates or participating in live
                  discussions.
                </p>
                <a
                  href="mailto:creators@pointbreak.app"
                  className="text-primary hover:underline text-lg"
                >
                  creators@pointbreak.app
                </a>
              </CardContent>
            </Card>

            {/* Investors & Advisors */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Handshake className="w-5 h-5" />
                  Investors & Advisors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Questions about PointBreak, fundraising, or strategic
                  alignment.
                </p>
                <a
                  href="mailto:investors@pointbreak.app"
                  className="text-primary hover:underline text-lg"
                >
                  investors@pointbreak.app
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="bg-card border-border overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <h3 className="pr-4">{faq.question}</h3>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-200",
                      openFAQ === index && "rotate-180",
                    )}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
