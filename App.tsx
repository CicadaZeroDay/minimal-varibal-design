import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Home from './pages/Home';
import Industries from './pages/Industries';
import NotFound from './pages/NotFound';
import PublishedGuide from './pages/PublishedGuide';
import { guideArticles } from './src/guide-articles';

const Blog = lazy(() => import('./pages/Blog'));
const Article = lazy(() => import('./pages/Article'));

function BlogArticleRoute() {
  const { slug } = useParams();
  const guide = guideArticles.find((item) => item.slug === slug);
  return guide ? <PublishedGuide key={guide.slug} article={guide} /> : <Article />;
}

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#0066FF] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export function AppContent() {
  return (
    <>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/:slug" element={<Industries />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogArticleRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}
