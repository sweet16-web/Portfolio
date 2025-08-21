'use client';

import { Calendar, Clock, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'Finding Inspiration in Everyday Life',
      excerpt: 'Discover how to find creative inspiration in the mundane moments and transform them into extraordinary design elements.',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'Design',
      featured: true,
    },
    {
      id: 2,
      title: 'Why Language Shapes the Way We Think',
      excerpt: 'Exploring the fascinating connection between language, thought, and cultural perspective in design and communication.',
      image: 'https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2024-01-10',
      readTime: '7 min read',
      category: 'Language',
      featured: false,
    },
    {
      id: 3,
      title: '5 Graphic Design Trends to Watch in 2025',
      excerpt: 'Stay ahead of the curve with these emerging design trends that will dominate the creative landscape this year.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2024-01-05',
      readTime: '6 min read',
      category: 'Trends',
      featured: false,
    },
    {
      id: 4,
      title: 'The Art of Cross-Cultural Design',
      excerpt: 'How to create designs that resonate across different cultures while maintaining universal appeal and accessibility.',
      image: 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2023-12-28',
      readTime: '8 min read',
      category: 'Culture',
      featured: true,
    },
    {
      id: 5,
      title: 'Building Your Personal Brand as a Designer',
      excerpt: 'Essential strategies for establishing a strong personal brand that attracts clients and showcases your unique style.',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2023-12-20',
      readTime: '10 min read',
      category: 'Branding',
      featured: false,
    },
    {
      id: 6,
      title: 'Interpreting in the Digital Age',
      excerpt: 'How technology is reshaping the interpretation industry and what it means for aspiring interpreters.',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2023-12-15',
      readTime: '9 min read',
      category: 'Technology',
      featured: false,
    },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <section id="blog" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Latest <span className="text-primary">Articles</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Insights on design, language, creativity, and the intersection of visual communication and cultural understanding.
            </p>
          </div>

          {/* Featured Posts */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {blogPosts.filter(post => post.featured).map((post, index) => (
              <article
                key={post.id}
                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:scale-105"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-xs px-3 py-1 rounded-full font-medium">
                    Featured
                  </div>
                  <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {formatDate(post.date)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <a
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors duration-300 group"
                  >
                    Read More
                    <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Regular Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => !post.featured).slice(0, 4).map((post, index) => (
              <article
                key={post.id}
                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-xl hover:scale-105"
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      {formatDate(post.date)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <a
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-sm transition-colors duration-300 group"
                  >
                    Read More
                    <ArrowRight size={14} className="ml-1 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <a
              href="/blog"
              className="glow-on-hover inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              View All Articles
              <ArrowRight size={20} className="ml-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}