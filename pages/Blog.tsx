import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogCard from '../components/blog/BlogCard';
import GuideLinks from '../components/GuideLinks';
import Breadcrumb from '../components/blog/Breadcrumb';
import { getArticles, getCategories } from '../lib/articles';
import { Article } from '../content/articles/types';
import { FileText, Loader2 } from 'lucide-react';

const Blog: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryFromUrl);
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [isLoading, setIsLoading] = useState(true);

  // Load articles from Supabase
  useEffect(() => {
    const loadArticles = async () => {
      setIsLoading(true);
      try {
        const [articlesData, categoriesData] = await Promise.all([
          getArticles(),
          getCategories()
        ]);
        setArticles(articlesData);
        setCategories(['All', ...categoriesData]);
      } catch (error) {
        console.error('Failed to load articles:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadArticles();
  }, []);

  // Sync with URL changes
  useEffect(() => {
    const category = searchParams.get('category') || 'All';
    setSelectedCategory(category);
  }, [searchParams]);

  // Handle category selection
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  useEffect(() => {
    document.title = 'Blog | No Missed Calls - AI Receptionist Insights';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Expert insights on AI receptionists, missed calls recovery, and growing your UK business.');
    }
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = 'https://nomissedcalls.uk/blog';
  }, []);

  // Filter articles by category
  const filteredArticles = selectedCategory === 'All'
    ? articles
    : articles.filter(a => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#0A0A0B] flex flex-col overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#0066FF] opacity-5 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[40%] h-[40%] bg-[#8B5CF6] opacity-5 blur-[150px] rounded-full"></div>
      </div>

      <Navbar />

      <main className="relative z-10 flex-1">
        {/* Hero Section */}
        <section className="pt-32 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                No Missed Calls <span className="gradient-text">Blog</span>
              </h1>
              <p className="text-xl text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
                Expert insights on AI receptionists, recovering missed calls, and growing your UK business.
              </p>
              <a className="nmc-quiet-link" href="/industries">Browse industry guides</a>
            </div>

            {/* Breadcrumbs */}
            <div className="flex justify-center mb-8">
              <Breadcrumb
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Blog' }
                ]}
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:ring-offset-2 focus:ring-offset-[#0A0A0B] ${
                    selectedCategory === category
                      ? 'bg-[#0066FF] text-white shadow-lg shadow-[#0066FF]/30'
                      : 'bg-white/5 text-[#E4E4E7] hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                  aria-label={`Filter articles by ${category}`}
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="nmc-shell"><GuideLinks /></div>

        {/* Articles Section */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-[#0066FF] animate-spin" />
              </div>
            ) : filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <BlogCard key={article.slug} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <FileText className="w-16 h-16 text-[#A1A1AA]/30 mx-auto mb-6" />
                <h2 className="text-2xl font-bold mb-2">No articles found</h2>
                <p className="text-[#A1A1AA]">Try selecting a different category.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
