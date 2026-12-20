import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Calendar } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { formatDate } from '../utils/formatters';
import { SafeImage } from '../components/WaterAnimation';

export default function Blog() {
  const { blogs } = useSite();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSlug = searchParams.get('post');
  const activePost = activeSlug
    ? blogs.find((b) => b.slug === activeSlug)
    : null;

  if (activePost) {
    return (
      <div className="bg-white min-h-screen py-12">
        <article className="max-w-3xl mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary mb-6 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Water Resource Center</span>
          </button>

          <div className="rounded-3xl overflow-hidden h-72 sm:h-96 mb-8 bg-primary-light/40">
            <SafeImage
              src={activePost.imageUrl}
              alt={activePost.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-3">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(activePost.createdAt) || 'Water Guide'}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-dark-text mb-4 leading-tight">
            {activePost.title}
          </h1>

          <p className="text-base text-secondary-text font-medium mb-6">
            {activePost.shortDescription}
          </p>

          <div className="prose max-w-none text-dark-text leading-relaxed whitespace-pre-line text-sm sm:text-base">
            {activePost.content}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <section className="water-soft-gradient py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Water Resource Center
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark-text mt-2 mb-4">
            Water Quality Insights &amp; Guides
          </h1>
          <p className="text-secondary-text max-w-2xl mx-auto text-sm sm:text-base">
            Learn about TDS levels, RO maintenance tips, and healthy hydration.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {blogs.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-primary-light/40 border border-sky-100">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-bold text-dark-text mb-1">
              No Published Articles Yet
            </h3>
            <p className="text-sm text-secondary-text">
              Articles published from the Admin Dashboard will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="bg-white rounded-3xl border border-sky-100 shadow-card overflow-hidden flex flex-col justify-between hover:shadow-soft transition-shadow"
              >
                <div>
                  <div className="h-52 overflow-hidden bg-primary-light/40">
                    <SafeImage
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-light text-primary text-[11px] font-semibold mb-3">
                      {formatDate(blog.createdAt) || 'Article'}
                    </span>
                    <h2 className="text-lg font-bold text-dark-text mb-2 line-clamp-2">
                      {blog.title}
                    </h2>
                    <p className="text-sm text-secondary-text line-clamp-3">
                      {blog.shortDescription}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setSearchParams({ post: blog.slug })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
