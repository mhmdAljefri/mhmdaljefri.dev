import { Text } from "@/components/ui/text";
import { JsonLd } from "@/components/json-ld";
import { getPosts } from "@/lib/posts";
import { absoluteUrl, site } from "@/lib/site";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import getPost from "./_utils/getPost";

type Props = {
  params: { slug: string };
};

// Pre-render every post at build time; unknown slugs return 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export default async function Post({ params }: Props) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const url = absoluteUrl(`/blog/${params.slug}`);
  const published = new Date(post.data.date).toISOString();

  return (
    <main className="flex flex-col min-h-screen pf-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.data.title,
          description: post.description,
          image: post.data.image ? [absoluteUrl(post.data.image)] : undefined,
          datePublished: published,
          dateModified: post.data.updated
            ? new Date(post.data.updated).toISOString()
            : published,
          url,
          mainEntityOfPage: url,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
      <article className="max-w-3xl flex flex-col gap-8 mt-8 mx-auto px-2">
        <header className="flex flex-col gap-3">
          <Text as="h1" size={6} className="font-bold">
            {post.data.title}
          </Text>
          <time dateTime={published} className="pf-mono text-sm opacity-60">
            {new Date(published).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </header>
        {post.data.image && (
          <Image
            src={post.data.image}
            alt={post.data.title}
            className="rounded-lg overflow-hidden"
            width={800}
            height={400}
            priority
          />
        )}
        <div
          className="prose md:prose-lg lg:prose-xl xl:prose-2xl dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </main>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};

  const path = `/blog/${params.slug}`;
  const images = post.data.image
    ? [{ url: post.data.image, alt: post.data.title }]
    : undefined;

  return {
    title: post.data.title,
    description: post.description,
    alternates: { canonical: path },
    authors: [{ name: site.name, url: site.url }],
    openGraph: {
      type: "article",
      url: path,
      title: post.data.title,
      description: post.description,
      publishedTime: new Date(post.data.date).toISOString(),
      authors: [site.url],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.data.title,
      description: post.description,
      images: images?.map((i) => i.url),
    },
  };
}
