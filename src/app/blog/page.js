import Link from "next/link";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Blog | Lumina AI Advisory",
  description: "Insights, trends, and expert perspectives on AI strategy, implementation, and governance for business leaders."
};

const blogPosts = [
  {
    id: 1,
    title: "5 Signs Your Organization Is Ready for AI Transformation",
    excerpt: "Discover the key indicators that signal your company is prepared to embark on a successful AI journey.",
    category: "AI Strategy",
    date: "2026-03-01",
    readTime: "6 min read",
    image: "/blog/ai-transformation.jpg"
  },
  {
    id: 2,
    title: "Vendor Selection: How to Choose the Right AI Partner",
    excerpt: "A practical framework for evaluating AI vendors without getting lost in the marketing hype.",
    category: "Vendor Evaluation",
    date: "2026-02-25",
    readTime: "8 min read",
    image: "/blog/vendor-selection.jpg"
  },
  {
    id: 3,
    title: "Building an AI Governance Framework That Actually Works",
    excerpt: "Learn how to create governance structures that enable innovation while managing risk.",
    category: "AI Governance",
    date: "2026-02-18",
    readTime: "10 min read",
    image: "/blog/governance.jpg"
  },
  {
    id: 4,
    title: "The ROI of AI: Measuring What Matters",
    excerpt: "Move beyond vanity metrics to measure the true business impact of your AI investments.",
    category: "ROI & Metrics",
    date: "2026-02-10",
    readTime: "7 min read",
    image: "/blog/roi.jpg"
  },
  {
    id: 5,
    title: "From Pilot to Production: Scaling AI Successfully",
    excerpt: "Why 87% of AI pilots never make it to production, and how to be in the successful 13%.",
    category: "Implementation",
    date: "2026-02-01",
    readTime: "9 min read",
    image: "/blog/scaling.jpg"
  },
  {
    id: 6,
    title: "AI for Mid-Market: You Don't Need a Fortune 500 Budget",
    excerpt: "Practical strategies for mid-sized companies to compete with AI without breaking the bank.",
    category: "AI Strategy",
    date: "2026-01-25",
    readTime: "6 min read",
    image: "/blog/mid-market.jpg"
  }
];

const categories = ["All", "AI Strategy", "Vendor Evaluation", "AI Governance", "Implementation", "ROI & Metrics"];

export default function BlogPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24 pb-20">
        {/* Header */}
        <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-4">
              Insights & Resources
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The Lumina <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-xl text-[#a1a1aa]">
              Expert perspectives on AI strategy, implementation, and governance for business leaders.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="px-6 mb-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    category === "All"
                      ? "bg-[#7c3aed] text-white"
                      : "bg-white/5 text-[#a1a1aa] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-[#0a0a1a] border border-white/10 rounded-2xl overflow-hidden hover:border-[#7c3aed]/50 transition-all duration-300"
                >
                  {/* Image placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-[#7c3aed]/20 to-[#f59e0b]/20 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl opacity-30">AI</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-xs font-medium mb-3">
                      {post.category}
                    </span>

                    <h2 className="text-xl font-semibold text-white mb-3 group-hover:text-[#a78bfa] transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-[#a1a1aa] text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-xs text-[#a1a1aa]">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="px-6 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Stay Updated
            </h2>
            <p className="text-[#a1a1aa] mb-6">
              Get the latest AI insights delivered to your inbox. No spam, just valuable content.
            </p>
            <form className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#a1a1aa]/50 focus:outline-none focus:border-[#7c3aed]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#7c3aed] text-white font-medium hover:bg-[#6d28d9] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
