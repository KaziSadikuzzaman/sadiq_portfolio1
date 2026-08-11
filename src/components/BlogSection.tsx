import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/portfolioData';
import { BlogPost } from '../types';
import { ArrowRight, Clock, X, Copy, Check } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="blog" className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-20 border-t border-white/10">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black text-[#FF5F1F] font-mono">
            PUBLICATIONS
          </span>
        </div>

        <h2 className="text-[36px] sm:text-[56px] md:text-[68px] font-display font-black tracking-tighter uppercase text-white leading-none mb-4">
          TECHNICAL <span className="text-[#FF5F1F]">INSIGHTS</span>
        </h2>
        <p className="text-white/60 text-sm sm:text-base max-w-xl mx-auto font-sans">
          Architectural patterns, performance engineering guides, and full-stack development breakdowns.
        </p>
      </div>

      {/* Grid of Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <div
            key={post.id}
            onClick={() => setActivePost(post)}
            className="bg-[#0A0A0A] border border-white/10 hover:border-[#FF5F1F] p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer group relative"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/50 mb-4">
                <span className="bg-[#151515] px-2.5 py-1 font-bold text-[#FF5F1F] border border-white/10">
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#FF5F1F]" />
                  {post.readTime}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-extrabold uppercase text-white mb-3 group-hover:text-[#FF5F1F] transition-colors leading-tight">
                {post.title}
              </h3>

              <p className="text-white/60 text-sm leading-relaxed mb-6 font-sans">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">{post.date}</span>
              <div className="inline-flex items-center gap-1.5 text-[#FF5F1F] font-mono text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                <span>READ ESSAY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full Article Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0A0A0A] border border-white/20 max-w-3xl w-full max-h-[85vh] p-6 md:p-10 shadow-2xl relative overflow-y-auto">
            <button
              onClick={() => setActivePost(null)}
              className="absolute top-6 right-6 text-white/60 hover:text-white p-2 bg-[#151515] border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-[#FF5F1F] mb-4">
              <span className="bg-[#151515] px-3 py-1 border border-white/10">
                {activePost.category}
              </span>
              <span>•</span>
              <span className="text-white/50">{activePost.date}</span>
              <span>•</span>
              <span className="text-white/50">{activePost.readTime}</span>
            </div>

            <h2 className="text-2xl md:text-4xl font-display font-black uppercase text-white mb-6 leading-tight">
              {activePost.title}
            </h2>

            <div className="prose prose-invert max-w-none text-white/70 text-sm md:text-base leading-relaxed space-y-4 font-sans">
              {activePost.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={idx} className="text-xl font-display font-extrabold uppercase text-[#FF5F1F] pt-4">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('#### ')) {
                  return (
                    <h4 key={idx} className="text-lg font-bold text-white pt-2">
                      {paragraph.replace('#### ', '')}
                    </h4>
                  );
                }
                if (paragraph.startsWith('```')) {
                  const codeSnippet = paragraph.replace(/```[a-z]*/, '').replace(/```$/, '').trim();
                  return (
                    <div key={idx} className="relative bg-[#111] border border-white/10 p-4 font-mono text-xs my-4 overflow-x-auto text-white">
                      <button
                        onClick={() => handleCopyCode(codeSnippet)}
                        className="absolute top-3 right-3 text-xs text-white/60 hover:text-white bg-[#1A1A1A] px-2.5 py-1 flex items-center gap-1 border border-white/10"
                      >
                        {copiedCode ? <Check className="w-3.5 h-3.5 text-[#FF5F1F]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                      </button>
                      <pre><code>{codeSnippet}</code></pre>
                    </div>
                  );
                }
                return <p key={idx}>{paragraph}</p>;
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
              <div className="flex gap-2 flex-wrap font-mono text-[10px] uppercase tracking-wider">
                {activePost.tags.map((tag, i) => (
                  <span key={i} className="bg-[#151515] px-2.5 py-1 text-white/60 border border-white/10">
                    #{tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-widest px-6 py-3 transition-colors cursor-pointer"
              >
                CLOSE ESSAY
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

