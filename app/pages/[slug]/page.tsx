// app/pages/[slug]/page.tsx
import { getPage } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import { Page } from '@/types';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    return {
      title: 'Page Not Found',
    };
  }

  return {
    title: `${page.metadata?.page_title || page.title} - Olio Mart`,
    description: page.metadata?.meta_description || '',
  };
}

export default async function PageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="prose prose-lg max-w-none">
          <div 
            dangerouslySetInnerHTML={{ __html: page.metadata?.page_content || '' }}
          />
        </article>
      </div>
    </div>
  );
}