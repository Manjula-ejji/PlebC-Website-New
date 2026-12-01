import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Share2, Check, Eye, Heart } from 'lucide-react';
import blogPosts from '../data/blogPosts.json';

export default function BlogPost() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center py-20 px-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Post Not Found</h1>
        <p className="text-gray-500 mb-6">The blog article you are looking for does not exist.</p>
        <Link
          to="/blog"
          className="inline-flex items-center space-x-2 text-[#111111] hover:underline font-medium"
        >
          <ArrowLeft size={16} />
          <span>Back to All Posts</span>
        </Link>
      </div>
    );
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 3 other recent posts
  const recentPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="w-full bg-white py-12 sm:py-16">
      <div className="max-w-[820px] mx-auto px-6">
        {/* Breadcrumb / Back link */}
        <div className="mb-8 flex items-center justify-between text-[14px]">
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-black transition"
          >
            <ArrowLeft size={16} />
            <span>All Posts</span>
          </Link>
        </div>

        {/* Post Container Card */}
        <div className="border border-gray-100 rounded-xl p-6 sm:p-10 shadow-sm">
          {/* Author & Meta */}
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center text-sm font-semibold">
              <User size={18} />
            </div>
            <div>
              <span className="font-semibold text-gray-900 block text-[15px]">
                {post.author}
              </span>
              <div className="flex items-center space-x-2 text-[13px] text-gray-500">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="type-section-heading text-[#111111] mb-8">
            {post.title}
          </h1>

          {/* Featured Cover Image */}
          <div className="mb-10 overflow-hidden rounded-lg bg-gray-100">
            <img
              src={post.cover}
              alt={post.title}
              className="w-full h-auto max-h-[500px] object-cover rounded-lg"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/assets/home/our_why_ultrasound.jpg';
              }}
            />
          </div>

          {/* Article Body */}
          <div
            className="prose prose-lg max-w-none text-[#2a2a2a] text-[16px] sm:text-[17px] leading-[1.8em] font-normal space-y-5"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Social Share & Interactions */}
          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-gray-500">
              <span className="text-[13px] font-medium mr-1 flex items-center">
                <Share2 size={16} className="mr-1.5" /> Share:
              </span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  window.location.href
                )}`}
                target="_blank"
                rel="noreferrer noopener"
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:text-blue-600 transition"
                aria-label="Share on Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  window.location.href
                )}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noreferrer noopener"
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:text-sky-500 transition"
                aria-label="Share on Twitter"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  window.location.href
                )}`}
                target="_blank"
                rel="noreferrer noopener"
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:text-blue-700 transition"
                aria-label="Share on LinkedIn"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <button
                onClick={handleCopyLink}
                className="px-3 py-1.5 border border-gray-200 rounded-full text-[12px] flex items-center space-x-1.5 hover:bg-gray-50 transition cursor-pointer"
                title="Copy link"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-600" />
                    <span className="text-emerald-600 font-medium">Copied!</span>
                  </>
                ) : (
                  <span>Copy Link</span>
                )}
              </button>
            </div>

            <div className="flex items-center space-x-4 text-gray-400 text-[13px]">
              <span className="flex items-center space-x-1">
                <Eye size={15} />
                <span>154 views</span>
              </span>
              <button className="flex items-center space-x-1 hover:text-red-500 transition">
                <Heart size={15} />
                <span>1</span>
              </button>
            </div>
          </div>
        </div>

        {/* Recent Posts Section */}
        <div className="mt-16">
          <h3 className="text-[22px] font-bold text-[#111111] font-montserrat mb-8 pb-3 border-b border-gray-100">
            Recent Posts
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {recentPosts.map((rPost) => (
              <Link
                key={rPost.slug}
                to={`/post/${rPost.slug}`}
                className="group flex flex-col bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  <img
                    src={rPost.cover}
                    alt={rPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h4 className="text-[14px] font-semibold text-gray-900 group-hover:text-[#008080] line-clamp-2 leading-[1.4em]">
                    {rPost.title}
                  </h4>
                  <span className="text-[11px] text-gray-400 mt-2 block">
                    {rPost.date}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
