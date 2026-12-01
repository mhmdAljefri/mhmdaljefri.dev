import fs from "fs";
import path from "path";
import fm from "gray-matter";
import readingTime from "reading-time";

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  image: string;
  readingTime: string;
};

// Plain-text summary of a markdown body, for meta descriptions (~155 chars).
export function excerpt(markdown: string, max = 155): string {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#+\s.*$/gm, " ")
    .replace(/[*_`>#~|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[,.;:]$/, "") + "…";
}

export function getPosts(): PostSummary[] {
  const directoryPath = path.join(process.cwd(), "content", "blog");

  const posts = fs
    .readdirSync(directoryPath)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const fileContent = fs.readFileSync(path.join(directoryPath, file), "utf8");
      const { data, content } = fm(fileContent);

      if (!data.date) {
        throw new Error(`${data.title} should have date`);
      }

      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        date: new Date(data.date).toISOString(),
        image: data.image,
        readingTime: readingTime(content).text,
      };
    });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
