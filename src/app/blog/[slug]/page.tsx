// Dynamic Blog Detail Page using Auto-Discovery
// Automatically loads any blog from folder structure

import { notFound } from 'next/navigation';
import { loadBlogData, getAllBlogs } from '@/lib/blogLoader';
import ProjectDetailUniversal from '@/components/ProjectDetailUniversal';
import { Metadata } from 'next';
import { siteConfig } from '@/lib/config';
import { getBlogImages } from '@/lib/generated/blogImageImports';
import { breadcrumbSchema, personSchema, shareImage, summaryAbstract } from '@/lib/profile';

const siteUrl = siteConfig.url || 'https://www.brettsnyder.me';

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  
  try {
    const blogData = await loadBlogData(slug);
    
    if (!blogData) {
      return {
        title: 'Blog Not Found',
        description: 'The requested blog post could not be found.',
      };
    }
    
    const hero = getBlogImages(slug).hero;
    const title = blogData.seoTitle || blogData.title;

    return {
      title,
      alternates: { canonical: `/blog/${slug}` },
      description: blogData.description,
      openGraph: {
        siteName: 'Brett Snyder',
        title: `${title} | Brett Snyder`,
        description: blogData.description,
        type: 'article',
        publishedTime: blogData.publishDate,
        modifiedTime: blogData.updatedDate || blogData.publishDate,
        images: [hero ? { url: hero.src, width: hero.width, height: hero.height, alt: blogData.title } : shareImage],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} | Brett Snyder`,
        description: blogData.description,
      },
    };
  } catch {
    return {
      title: 'Blog Not Found',
      description: 'The requested blog post could not be found.',
    };
  }
}

// Main blog detail page component
export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;

  // Add validation before processing
  if (!slug || typeof slug !== 'string' || slug.length === 0) {
    notFound();
  }

  // Sanitize slug for security
  const sanitizedSlug = slug.replace(/[^a-zA-Z0-9-_]/g, '');
  if (sanitizedSlug.length === 0 || sanitizedSlug !== slug) {
    notFound();
  }

  // Load the blog data using auto-discovery
  const blog = await loadBlogData(sanitizedSlug).catch((error) => {
    console.error('Failed to load blog:', error);
    return null;
  });

  if (!blog) {
    notFound();
  }

  // Convert blog data to project data format for the universal component
  const adaptedBlog = {
    ...blog,
    technologies: blog.tags, // Map tags to technologies for compatibility
  };

  // Previous/next follow the /blog list order; only id + title go to the client
  const all = await getAllBlogs();
  const index = all.findIndex((b) => b.id === sanitizedSlug);
  const [prev, next] = [all[index - 1], all[index + 1]].map((b) => (index >= 0 && b ? { id: b.id, title: b.title } : null));

  const heroImage = getBlogImages(sanitizedSlug).hero;

  // ponytail: every post is Brett's, so author is his shared Person entity; frontmatter author is display-only.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: blog.title,
        description: blog.description,
        url: `${siteUrl}/blog/${sanitizedSlug}`,
        datePublished: blog.publishDate,
        dateModified: blog.updatedDate || blog.publishDate,
        author: personSchema,
        abstract: summaryAbstract(blog.content?.keyAchievements),
        keywords: blog.tags,
        ...(heroImage && { image: `${siteUrl}${heroImage.src}` }),
      },
      breadcrumbSchema('Blog', 'blog', blog.title),
    ],
  };

  // Render using the universal project detail component with blog content type
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailUniversal project={adaptedBlog} contentType="blog" prev={prev} next={next} />
    </>
  );
}

// Generate static paths for all available blogs at build time
export async function generateStaticParams() {
  // Use pre-generated static manifest instead of filesystem discovery for Vercel compatibility
  const { getStaticBlogParams } = await import('@/lib/generated/blogManifest');
  return getStaticBlogParams();
}
