import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, MessageCircle, Heart, User } from 'lucide-react';
import blogPosts from '../data/blogPosts.json';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter((post) => {
    const q = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      post.author.toLowerCase().includes(q)
    );
  });

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen py-12 sm:py-16">
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Blog Header & Category Bar matching Wix */}
        <div className="bg-white rounded-lg p-6 sm:p-8 shadow-sm border border-gray-100 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-gray-100">
            <div>
              <h1 className="type-section-heading text-[#111111]">
                Blog
              </h1>
              <p className="type-supporting text-gray-500 mt-1">
                Insights, clinical advancements, and updates from PlebC
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-[280px]">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-md text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:bg-white transition"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="pt-4 flex items-center space-x-6 text-[14px] font-medium font-montserrat">
            <button className="text-black border-b-2 border-black pb-2 -mb-[17px] font-semibold">
              All Posts
            </button>
          </div>
        </div>

        {/* Post Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg border border-gray-100">
            <p className="text-gray-500 text-[16px]">No articles found matching "{searchQuery}".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                {/* Cover Image */}
                <Link to={`/post/${post.slug}`} className="block overflow-hidden aspect-[16/9] bg-gray-100">
                  <img
                    src={post.cover}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/assets/home/our_why_ultrasound.jpg';
                    }}
                  />
                </Link>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Author & Meta */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center text-xs font-semibold">
                        <User size={14} />
                      </div>
                      <div className="text-[12px] text-gray-500">
                        <span className="font-medium text-gray-800 block">
                          {post.author}
                        </span>
                        <div className="flex items-center space-x-1.5">
                          <span>{post.date}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>

                    {/* Post Title */}
                    <Link to={`/post/${post.slug}`}>
                      <h2 className="text-[20px] sm:text-[22px] font-bold text-[#111111] leading-[1.35em] group-hover:text-[#008080] transition-colors mb-3">
                        {post.title}
                      </h2>
                    </Link>

                    {/* Excerpt */}
                    <p className="text-[14px] text-gray-600 leading-[1.6em] line-clamp-3 mb-4">
                      {post.description}
                    </p>
                  </div>

                  {/* Card Footer with like/views stats matching Wix blog */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-gray-400 text-[12px]">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center space-x-1 hover:text-gray-600">
                        <Eye size={14} />
                        <span>128</span>
                      </span>
                      <span className="flex items-center space-x-1 hover:text-gray-600">
                        <MessageCircle size={14} />
                        <span>0</span>
                      </span>
                    </div>
                    <button className="flex items-center space-x-1 hover:text-red-500 transition-colors">
                      <Heart size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
