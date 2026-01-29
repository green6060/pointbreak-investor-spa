import { Card, CardContent } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const teamMembers = [
  {
    name: "Meredith Randol",
    bio: "Marketing Lead at PointBreak, overseeing go-to-market strategy, influencer partnerships, and campaign execution. She brings over nine years of experience leading digital and influencer marketing initiatives for brands including Google Pixel, TikTok LIVE, Huawei, and Uber. Her focus at PointBreak is driving creator growth, platform adoption, and scalable audience engagement strategies.",
  },
  {
    name: "Dallas Parker",
    bio: "Senior Frontend Engineer at PointBreak, focused on building high-performance, user-facing features across the live debate and streaming experience. He brings over six years of experience delivering production web applications, with prior roles at Tesla and Domo. His work emphasizes execution, scalability, and polished user experience using modern React and TypeScript frameworks.",
  },
  {
    name: "Chris Morrison",
    bio: "AI Lead at PointBreak, overseeing systems responsible for real-time fact-checking and AI-generated highlights from live debates. He is a full-stack engineer with experience building production software at GetPlaza.ai and Loopedin, with a background spanning TypeScript, Python, and AI-driven applications. His focus is on scalable, performance-oriented AI systems that enhance clarity and engagement.",
  },
  {
    name: "Manuel Cardenas",
    bio: "Founder and CEO of PointBreak, responsible for product vision, company strategy, and early organizational development. He brings over a decade of experience in banking and financial services, with a background in risk analysis, operations, and process optimization. At PointBreak, he leads vision into execution—aligning product and strategy to reshape how live discussions are structured, experienced, and shared.",
  },
];

export function AboutPage() {
  const section1 = useScrollAnimation();
  const section2 = useScrollAnimation();
  const section3 = useScrollAnimation();

  return (
    <div className="w-full">
      {/* Our Mission Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={section1.ref}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32 transition-all duration-1000 ${
              section1.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div>
              <h2 className="mb-6">Our Mission</h2>
              <p className="text-muted-foreground mb-4">
                To power the next evolution of live discussion.
              </p>
              <p className="text-muted-foreground mb-4">
                PointBreak exists to improve how ideas are exchanged online. We
                believe meaningful discussion should be easy to follow,
                rewarding to participate in, and designed to move conversations
                forward—not fragment them.
              </p>
              <p className="text-muted-foreground">
                By combining structured formats with intelligent tools, we turn
                live discussions into experiences that create clarity, encourage
                thoughtful participation, and continue to inform and engage even
                after the conversation ends.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                  alt="Team collaboration"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
          </div>

          <div
            ref={section2.ref}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
              section2.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative order-2 lg:order-1">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800"
                  alt="Platform development"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="mb-6">Why PointBreak, Why Now</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Online discussion is growing—but the tools that support
                  meaningful debate haven't kept up. Long streams, scattered
                  comments, and formats that often get out of hand make it
                  harder for conversations to move forward.
                </p>
                <p>
                  PointBreak is being built alongside early creators to address
                  this gap, starting with live political debates and expanding
                  into broader discussion-driven formats over time. Our focus is
                  on creating a foundation that scales across topics and
                  communities, without losing clarity, structure, or engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-32 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">The Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals building the future of debate streaming
            </p>
          </div>

          <div
            ref={section3.ref}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 ${
              section3.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {teamMembers.map((member) => (
              <Card key={member.name} className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="mb-4">{member.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
